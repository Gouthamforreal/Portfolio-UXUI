import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import Approach from "@/components/Approach";
import Services from "@/components/Services";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <Layout>
      <Hero />
      <Philosophy />
      <Approach />
      <Services />
      <Skills />
    </Layout>
  );
}
