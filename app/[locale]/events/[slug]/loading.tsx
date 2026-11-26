import { Container } from "@/components/layout/Container";
import { Skeleton } from "@/components/ui/skeleton";

export default function EventLoading(): React.ReactElement {
  return (
    <Container className="pb-20 pt-28">
      <Skeleton className="h-[40vh] w-full" />
      <Skeleton className="mt-8 h-12 w-2/3" />
      <Skeleton className="mt-4 h-24 w-full" />
    </Container>
  );
}
