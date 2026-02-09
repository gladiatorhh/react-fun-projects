import { useState } from "react";
import NewProject from "./components/NewProject";
import NoProjects from "./components/NoProjects";
import ProjectSidebar from "./components/ProjectsSidebar";
import Project from "./components/Project";

function App() {
  const [projectsState, setProjectsState] = useState({
    selectedProjectId: undefined,
    projects: [],
    tasks: []
  });


  function addStartProjectHandler() {
    setProjectsState(prevState => {
      return {
        ...prevState,
        selectedProjectId: null,
      }
    })
  }

  function addHandler(project) {
    setProjectsState(prevState => {
      const newProject = {
        ...project,
        id: Math.random()
      };
      return {
        ...prevState,
        selectedProjectId: undefined,
        projects: [...prevState.projects, newProject]
      }
    })
  }

  function addTaskHandler(taskName) {
    setProjectsState(prevState => {
      const newTask = {
        text: taskName,
        projectId: prevState.selectedProjectId,
        id: Math.random()
      };
      return {
        ...prevState,
        tasks: [...prevState.tasks, newTask]
      }
    })
  }

  function cancelAddProjectHandler() {
    setProjectsState(prevState => {
      return {
        ...prevState,
        selectedProjectId: undefined
      }
    })
  }

  function projectSelectHandler(projectId) {
    setProjectsState(prevState => {
      return {
        ...prevState,
        selectedProjectId: projectId
      }
    })
  }

  function projectDeleteHandler() {
    setProjectsState(prevState => {
      return {
        ...prevState,
        selectedProjectId: undefined,
        projects: prevState.projects.filter(p => p.id !== prevState.selectedProjectId)
      }
    });
  }

  function deleteTaskHandler(id) {
    setProjectsState(prevState => {
      return {
        ...prevState,
        tasks: prevState.tasks.filter(t => t.id !== id)
      }
    });
  }

  const selectedProject = projectsState.projects.find(p => p.id === projectsState.selectedProjectId)
  const tasks = projectsState.tasks.filter(t => t.projectId === projectsState.selectedProjectId);
  let content = <Project project={selectedProject} onDelete={projectDeleteHandler} onAddTask={addTaskHandler} onDeleteTask={deleteTaskHandler} tasks={tasks} />;

  if (projectsState.selectedProjectId === null) {
    content = <NewProject onAdd={addHandler} onCancel={cancelAddProjectHandler} />
  }
  else if (projectsState.selectedProjectId === undefined) {
    content = <NoProjects onAddProjectStart={addStartProjectHandler} />
  }

  return (
    <main className="h-screen my-8 flex gap-8">
      <ProjectSidebar onAddProjectStart={addStartProjectHandler} projects={projectsState.projects}
        onSelect={projectSelectHandler} selectedProjectId={projectsState.selectedProjectId} />
      {content}
    </main>
  );
}

export default App;
