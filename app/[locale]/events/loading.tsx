import { Container } from "@/components/layout/Container";
import { Skeleton } from "@/components/ui/skeleton";

export default function EventsLoading(): React.ReactElement {
  return (
    <Container className="pb-20 pt-32">
      <Skeleton className="h-8 w-32" />
      <Skeleton className="mt-4 h-14 w-2/3" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <Skeleton key={index} className="h-80" />
        ))}
      </div>
    </Container>
  );
}
