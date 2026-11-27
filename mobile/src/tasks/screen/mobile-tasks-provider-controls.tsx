import type { ConnectionPresentationModel } from '../screen-state/use-mobile-tasks-connection-presentation'
import { ScrollView } from 'react-native'
import { SlidersHorizontal } from 'lucide-react-native'
import { FilterChip } from '../../components/nav-bar/FilterChip'
import { renderMobileTasksGitHubViewControls } from './mobile-tasks-github-view-controls'
import { renderMobileTasksLinearViewControls } from '../providers/linear/mobile-tasks-linear-view-controls'
import { renderMobileTasksJiraViewControls } from '../providers/jira/mobile-tasks-jira-view-controls'
import { mobileTasksFilterCount } from './mobile-tasks-filter-sheet'

/** The scope dropdowns, then the one Filter chip that opens Filter & display. */
export function renderMobileTasksProviderControls(model: ConnectionPresentationModel) {
  const { styles, t } = model
  const {
    effectiveRepoIds,
    githubMode,
    gitlabFilterLabel,
    gitlabView,
    hostedRepos,
    jiraConnection,
    linearConnected,
    provider,
    repoPickerLabel,
    setShowFilterSheet,
    setShowGitLabFilterPicker,
    setShowGitLabViewPicker,
    setShowRepoPicker,
    taskUiReady
  } = model
  if (
    (provider === 'linear' && !linearConnected) ||
    (provider === 'jira' && !jiraConnection.connected)
  ) {
    return null
  }
  const filterCount = mobileTasksFilterCount(model)
  const gitlabViewLabel =
    gitlabView === 'project'
      ? t('tasks.providerControls.projectMergeRequests', 'Project MRs')
      : t('tasks.providerControls.myTodos', 'My Todos')
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.toolbar}
    >
      {provider === 'gitlab' || (provider === 'github' && githubMode !== 'project') ? (
        <FilterChip
          label={repoPickerLabel}
          menu
          active={effectiveRepoIds.size > 0 && effectiveRepoIds.size < hostedRepos.length}
          disabled={!taskUiReady}
          accessibilityLabel={t('tasks.providerControls.reposLabel', 'Repositories: {{repos}}', {
            repos: repoPickerLabel
          })}
          onPress={() => setShowRepoPicker(true)}
        />
      ) : null}

      {renderMobileTasksGitHubViewControls(model)}

      {provider === 'gitlab' ? (
        <>
          <FilterChip
            label={gitlabViewLabel}
            menu
            disabled={!taskUiReady}
            onPress={() => setShowGitLabViewPicker(true)}
          />
          {gitlabView === 'project' ? (
            <FilterChip
              label={gitlabFilterLabel}
              menu
              disabled={!taskUiReady}
              onPress={() => setShowGitLabFilterPicker(true)}
            />
          ) : null}
        </>
      ) : null}

      {renderMobileTasksLinearViewControls(model)}

      {renderMobileTasksJiraViewControls(model)}

      <FilterChip
        label={
          filterCount > 0
            ? t('tasks.providerControls.filterCount', 'Filter · {{count}}', {
                count: filterCount
              })
            : t('tasks.providerControls.filter', 'Filter')
        }
        icon={SlidersHorizontal}
        active={filterCount > 0}
        disabled={!taskUiReady}
        accessibilityLabel={t('tasks.providerControls.filterLabel', 'Filter and display')}
        onPress={() => setShowFilterSheet(true)}
      />
    </ScrollView>
  )
}
