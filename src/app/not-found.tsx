import { ButtonLink } from "@/components/Button";
import { Label } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="page-x pb-40 pt-[calc(var(--nav-h)+112px)]">
      <Label>404</Label>
      <h1 className="t-h1 mt-4 max-w-[12ch]">This page does not exist.</h1>
      <div className="mt-10">
        <ButtonLink href="/">Back home</ButtonLink>
      </div>
    </section>
  );
}
