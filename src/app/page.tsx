import { Hero } from "@/components/sections/Hero";
import { DynamicAgentSandbox } from "@/components/sections/DynamicAgentSandbox";
import { WhyAppsAreDying } from "@/components/sections/WhyAppsAreDying";
import { ServicesBento } from "@/components/sections/ServicesBento";
import { ArchitectureTrust } from "@/components/sections/ArchitectureTrust";
import { RoiCalculator } from "@/components/sections/RoiCalculator";
import { VerticalsGrid } from "@/components/sections/VerticalsGrid";
import { AgentQuoteFlow } from "@/components/sections/AgentQuoteFlow";

export default function HomePage() {
  return (
    <>
      <Hero />
      <DynamicAgentSandbox />
      <WhyAppsAreDying />
      <ServicesBento />
      <ArchitectureTrust />
      <RoiCalculator />
      <VerticalsGrid />
      <AgentQuoteFlow />
    </>
  );
}
