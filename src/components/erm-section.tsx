import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type ErmSectionProps = {
  title: string;
  description: string;
  highlights: string[];
  metrics?: { label: string; value: string }[];
};

export function ErmSection({
  title,
  description,
  highlights,
  metrics = [],
}: ErmSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">{title}</CardTitle>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent className="space-y-6">
        {metrics.length > 0 ? (
          <div className="grid gap-3 md:grid-cols-3">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg border bg-background px-4 py-3"
              >
                <p className="text-sm text-muted-foreground">{metric.label}</p>
                <p className="text-xl font-semibold">{metric.value}</p>
              </div>
            ))}
          </div>
        ) : null}
        <div className="flex flex-wrap gap-2">
          {highlights.map((item) => (
            <Badge key={item} variant="secondary">
              {item}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
