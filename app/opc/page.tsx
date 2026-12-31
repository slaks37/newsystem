import {
  Directory,
  directoryMetadata,
  type Props,
} from "@/components/toolkit/Directory";
export const dynamic = "force-dynamic";
export const generateMetadata = (props: Props) =>
  directoryMetadata("/opc", props);
export default function OPC(props: Props) {
  return <Directory {...props} opc />;
}
