import { PortfolioShowcase } from "@/components/PortfolioShowcase";
import { PROJECTS } from "@/data/projects";

export default function Home() {
  return <PortfolioShowcase projects={PROJECTS} />;
}
