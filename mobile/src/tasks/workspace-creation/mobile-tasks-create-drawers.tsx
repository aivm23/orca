import type { ConnectionPresentationModel } from '../screen-state/use-mobile-tasks-connection-presentation'
import { BottomDrawer } from '../../components/bottom-drawer/BottomDrawer'
import { View, Text, Pressable, ActivityIndicator } from 'react-native'
import { TaskProviderLogo } from '../../components/icons/TaskProviderLogo'
import { pressedStyle } from '../../theme/mobile-theme'
import { ChevronDown, ExternalLink, Lock } from 'lucide-react-native'
import { MessageBox } from '../../components/composer-input/MessageBox'
import { TextField } from '../../components/composer-input/TextField'
import { PickerModal } from '../../components/sheets/PickerModal'
import { openExternalLink } from '../../platform/external-links/external-link'
import { getRepoBadgeColor } from '../repositories/mobile-tasks-repository-presentation'
import type { RepoSummary, LinearTeam } from '../mobile-tasks-provider-detail-types'
import {
  hasGitHubIssueSourceChoice,
  issueSourceSlug
} from '../item-detail/mobile-tasks-reviewer-linear'
import { TASK_SECONDARY_DRAWER_Z_INDEX } from '../task-list/mobile-tasks-options'

export function renderMobileTasksCreateDrawer(model: ConnectionPresentationModel) {
  const {
    colors,
    createBody,
    createTask,
    createTitle,
    creatingTask,
    provider,
    providerLabel,
    selectedCreateGitHubSources,
    selectedCreateIssuePreference,
    selectedCreateRepo,
    selectedCreateTarget,
    selectedCreateTargetLabel,
    setCreateBody,
    setCreateTitle,
    setGitHubIssueSourcePreference,
    setShowCreateTargetPicker,
    setShowCreateTask,
    showCreateTask,
    styles,
    t,
    taskUiReady
  } = model
  return (
    <BottomDrawer
      visible={taskUiReady && showCreateTask}
      onClose={() => {
        setShowCreateTargetPicker(false)
        setShowCreateTask(false)
      }}
    >
      <View style={styles.sheetHeader}>
        <View style={styles.sheetTitleRow}>
          <TaskProviderLogo provider={provider} size={16} color={colors.textPrimary} />
          <Text style={styles.sheetTitle}>
            {t('tasks.tasksCreateDrawers.newIssueTitle', 'New {{providerLabel}} Issue', {
              providerLabel
            })}
          </Text>
        </View>
        <Text style={styles.sheetSubtitle}>
          {provider === 'github' || provider === 'gitlab'
            ? t(
                'tasks.tasksCreateDrawers.repositorySubtitle',
                'Create an issue in the selected repository.'
              )
            : t(
                'tasks.tasksCreateDrawers.linearTeamSubtitle',
                'Create an issue in the selected Linear team.'
              )}
        </Text>
      </View>

      <View style={styles.createForm}>
        <Text style={styles.fieldLabel}>
          {provider === 'github' || provider === 'gitlab'
            ? t('tasks.tasksCreateDrawers.repository', 'Repository')
            : t('tasks.tasksCreateDrawers.team', 'Team')}
        </Text>
        <Pressable
          style={({ pressed }) => [
            styles.targetButton,
            styles.targetButtonOnSheet,
            pressed && pressedStyle
          ]}
          disabled={!taskUiReady}
          onPress={() => {
            if (!taskUiReady) {
              return
            }
            setShowCreateTargetPicker(true)
          }}
        >
          {provider === 'github' || provider === 'gitlab' ? (
            <View
              style={[
                styles.pickerRepoDot,
                selectedCreateTarget
                  ? {
                      backgroundColor: getRepoBadgeColor(
                        'badgeColor' in selectedCreateTarget ? selectedCreateTarget : undefined
                      )
                    }
                  : undefined
              ]}
            />
          ) : null}
          <Text style={styles.targetButtonText} numberOfLines={1}>
            {selectedCreateTargetLabel}
          </Text>
          <ChevronDown size={14} color={colors.textMuted} />
        </Pressable>

        {provider === 'github' &&
        selectedCreateRepo &&
        hasGitHubIssueSourceChoice(selectedCreateGitHubSources) ? (
          <View style={styles.issueSourceBox}>
            <Text style={styles.fieldLabel}>
              {t('tasks.tasksCreateDrawers.issueSource', 'Issue source')}
            </Text>
            <Text style={styles.issueSourceHint} numberOfLines={2}>
              {t('tasks.tasksCreateDrawers.fileIn', 'File in {{slug}}', {
                slug:
                  selectedCreateIssuePreference === 'origin'
                    ? issueSourceSlug(t, selectedCreateGitHubSources?.prs)
                    : issueSourceSlug(t, selectedCreateGitHubSources?.upstreamCandidate)
              })}
            </Text>
            <View style={styles.issueSourceSegment}>
              {(['upstream', 'origin'] as const).map((preference) => {
                const selected = selectedCreateIssuePreference === preference
                const slug =
                  preference === 'upstream'
                    ? issueSourceSlug(t, selectedCreateGitHubSources?.upstreamCandidate)
                    : issueSourceSlug(t, selectedCreateGitHubSources?.prs)
                return (
                  <Pressable
                    key={preference}
                    style={({ pressed }) => [
                      styles.issueSourceSegmentButton,
                      selected && styles.issueSourceSegmentButtonActive,
                      pressed && pressedStyle
                    ]}
                    accessibilityState={{ selected }}
                    onPress={() =>
                      void setGitHubIssueSourcePreference(selectedCreateRepo, preference)
                    }
                  >
                    <Text
                      style={[
                        styles.issueSourceSegmentText,
                        selected && styles.issueSourceSegmentTextActive
                      ]}
                    >
                      {preference === 'upstream'
                        ? t('tasks.tasksCreateDrawers.upstream', 'Upstream')
                        : t('tasks.tasksCreateDrawers.origin', 'Origin')}
                    </Text>
                    <Text style={styles.issueSourceSlug} numberOfLines={1}>
                      {slug}
                    </Text>
                  </Pressable>
                )
              })}
            </View>
          </View>
        ) : null}

        <Text style={styles.fieldLabel}>{t('tasks.tasksCreateDrawers.title', 'Title')}</Text>
        <TextField
          value={createTitle}
          onChangeText={setCreateTitle}
          placeholder={t('tasks.tasksCreateDrawers.titlePlaceholder', 'Task title')}
          autoCapitalize="sentences"
          returnKeyType="next"
        />

        <Text style={styles.fieldLabel}>
          {t('tasks.tasksCreateDrawers.description', 'Description')}
        </Text>
        <MessageBox
          value={createBody}
          onChangeText={setCreateBody}
          placeholder={t('tasks.tasksCreateDrawers.descriptionPlaceholder', 'Add context')}
        />

        <Pressable
          style={({ pressed }) => [
            styles.createButton,
            (!taskUiReady || !createTitle.trim() || creatingTask) && styles.createButtonDisabled,
            pressed && pressedStyle
          ]}
          disabled={!taskUiReady || !createTitle.trim() || creatingTask}
          onPress={() => void createTask()}
        >
          {creatingTask ? (
            <ActivityIndicator size="small" color={colors.bgBase} />
          ) : (
            <Text style={styles.createButtonText}>
              {t('tasks.tasksCreateDrawers.createIssue', 'Create Issue')}
            </Text>
          )}
        </Pressable>
      </View>
    </BottomDrawer>
  )
}

export function renderMobileTasksCreateTargetPicker(model: ConnectionPresentationModel) {
  const {
    createTargetOptions,
    provider,
    selectedCreateTarget,
    setCreateRepoId,
    setCreateTeamId,
    setShowCreateTargetPicker,
    showCreateTargetPicker,
    showCreateTask,
    t,
    taskUiReady
  } = model
  return (
    <PickerModal
      visible={taskUiReady && showCreateTask && showCreateTargetPicker}
      title={
        provider === 'linear'
          ? t('tasks.tasksCreateDrawers.linearTeam', 'Linear Team')
          : t('tasks.tasksCreateDrawers.repository', 'Repository')
      }
      options={createTargetOptions}
      selected={
        provider === 'github' || provider === 'gitlab'
          ? ((selectedCreateTarget as RepoSummary | null)?.id ?? '')
          : ((selectedCreateTarget as LinearTeam | null)?.id ?? '')
      }
      onSelect={(value) => {
        if (provider === 'github' || provider === 'gitlab') {
          setCreateRepoId(value)
        } else {
          setCreateTeamId(value)
        }
      }}
      onClose={() => setShowCreateTargetPicker(false)}
    />
  )
}

export function renderMobileTasksLinearConnectDrawer(model: ConnectionPresentationModel) {
  const {
    colors,
    connectLinearAccount,
    linearApiKeyDraft,
    linearConnectError,
    linearConnectState,
    setLinearApiKeyDraft,
    setLinearConnectError,
    setLinearConnectState,
    setShowLinearConnect,
    showLinearConnect,
    styles,
    t,
    taskUiReady
  } = model
  return (
    <BottomDrawer
      visible={taskUiReady && showLinearConnect}
      onClose={() => {
        if (linearConnectState !== 'connecting') {
          setShowLinearConnect(false)
        }
      }}
    >
      <View style={styles.sheetHeader}>
        <View style={styles.sheetTitleRow}>
          <TaskProviderLogo provider="linear" size={16} color={colors.textPrimary} />
          <Text style={styles.sheetTitle}>
            {t('tasks.tasksCreateDrawers.connectLinearWorkspace', 'Connect Linear workspace')}
          </Text>
        </View>
        <Text style={styles.sheetSubtitle}>
          {t(
            'tasks.tasksCreateDrawers.linearConnectSubtitle',
            'Paste a Personal API key to browse issues from that workspace.'
          )}
        </Text>
      </View>
      <View style={styles.createForm}>
        <Text style={styles.fieldLabel}>
          {t('tasks.tasksCreateDrawers.personalApiKey', 'Personal API key')}
        </Text>
        <TextField
          value={linearApiKeyDraft}
          onChangeText={(next) => {
            setLinearApiKeyDraft(next)
            if (linearConnectState === 'error') {
              setLinearConnectState('idle')
              setLinearConnectError('')
            }
          }}
          placeholder="lin_api_..."
          autoCapitalize="none"
          autoCorrect={false}
          secureTextEntry
          editable={linearConnectState !== 'connecting'}
          onSubmitEditing={() => void connectLinearAccount()}
        />
        {linearConnectState === 'error' && linearConnectError ? (
          <Text style={styles.detailError}>{linearConnectError}</Text>
        ) : null}
        <Pressable
          style={({ pressed }) => [styles.inlineTextLink, pressed && pressedStyle]}
          onPress={() => void openExternalLink('https://linear.app/settings/account/security')}
        >
          <ExternalLink size={13} color={colors.textSecondary} />
          <Text style={styles.inlineTextLinkText}>
            {t('tasks.tasksCreateDrawers.linearSettingsLink', 'Open Linear settings')}
          </Text>
        </Pressable>
        <View style={styles.securityHintRow}>
          <Lock size={13} color={colors.textMuted} />
          <Text style={styles.securityHintText}>
            {t(
              'tasks.tasksCreateDrawers.keySecurityHint',
              'Your key is encrypted via the host OS keychain and stored locally.'
            )}
          </Text>
        </View>
        <Pressable
          style={({ pressed }) => [
            styles.createButton,
            (!linearApiKeyDraft.trim() || linearConnectState === 'connecting') &&
              styles.createButtonDisabled,
            pressed && pressedStyle
          ]}
          disabled={!linearApiKeyDraft.trim() || linearConnectState === 'connecting'}
          onPress={() => void connectLinearAccount()}
        >
          {linearConnectState === 'connecting' ? (
            <ActivityIndicator size="small" color={colors.bgBase} />
          ) : (
            <Text style={styles.createButtonText}>
              {t('tasks.tasksCreateDrawers.connect', 'Connect')}
            </Text>
          )}
        </Pressable>
      </View>
    </BottomDrawer>
  )
}

export function renderMobileTasksWorkspaceCreateTargetPicker(model: ConnectionPresentationModel) {
  const {
    openWorkspaceCreate,
    repoPickerHandoff,
    t,
    taskUiReady,
    workspaceRepoOptions,
    workspaceRepoPickerItem,
    workspaceRepos
  } = model
  return (
    <PickerModal
      visible={taskUiReady && workspaceRepoPickerItem != null}
      title={t('tasks.tasksCreateDrawers.createWorkspaceIn', 'Create Workspace In')}
      options={workspaceRepoOptions}
      selected={workspaceRepos[0]?.id ?? ''}
      onSelect={(repoId) => {
        if (workspaceRepoPickerItem) {
          const item = workspaceRepoPickerItem
          repoPickerHandoff.closeThen(() => openWorkspaceCreate(item, repoId))
        }
      }}
      {...repoPickerHandoff.drawerProps}
      zIndex={TASK_SECONDARY_DRAWER_Z_INDEX}
    />
  )
}
