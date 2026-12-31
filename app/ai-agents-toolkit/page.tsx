import {
  Directory,
  directoryMetadata,
  type Props,
} from "@/components/toolkit/Directory";
export const dynamic = "force-dynamic";
export const generateMetadata = (props: Props) =>
  directoryMetadata("/ai-agents-toolkit", props);
export default function Toolkit(props: Props) {
  return <Directory {...props} />;
}
