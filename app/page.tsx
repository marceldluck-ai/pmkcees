import NewYearExperience from "@/components/NewYearExperience";
import { getGreetingDirectory } from "@/lib/greetings";

export default function Home() {
  const directory = getGreetingDirectory();

  return <NewYearExperience directory={directory} />;
}