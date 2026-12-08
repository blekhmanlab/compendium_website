import Button from "@/components/Button";

export default function Compare() {
  return (
    <section>
      <h2>Compare</h2>

      <p>
        Compare your data to ours with the <i>MicroSpective</i> tool.
      </p>

      <Button design="accent" to="/microspective">
        MicroSpective
      </Button>
    </section>
  );
}
