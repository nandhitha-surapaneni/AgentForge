import { CenterPanel } from './workspace/CenterPanel';
import { RightSidebar } from './workspace/RightSidebar';
import { ProjectState } from '../types';

export function MainWorkspace({ project }: { project: ProjectState }) {
  return (
    <div className="flex-1 flex overflow-hidden w-full relative">
      <CenterPanel project={project} />
      <RightSidebar />
    </div>
  );
}
