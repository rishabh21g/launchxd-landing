import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { COMPARISONS, type Comparison as Data } from "@/lib/compare";
import { cn } from "@/lib/utils";

export function CompareTable({ comparison: { name, products, rows } }: { comparison: Data }) {
  return (
    <Table aria-label={`LaunchXd and other ${name.toLowerCase()}`} className={cn("table-fixed sm:text-base", products.length > 4 ? "min-w-5xl" : "min-w-3xl")}>
      <TableHeader>
        <TableRow>
          <TableHead className="w-28 sm:w-44">
            <span className="sr-only">Compared on</span>
          </TableHead>
          {products.map((product, i) => (
            <TableHead key={product.name} scope="col" className={cn("h-16 px-4 text-lg leading-tight whitespace-normal sm:text-xl", i === 0 && "rounded-t-xl bg-flare text-ink")}>
              {product.name}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map(({ about, cells }) => (
          <TableRow key={about}>
            <TableHead scope="row" className="h-auto py-4 pl-0 align-top whitespace-normal">
              {about}
            </TableHead>
            {cells.map((cell, i) => (
              <TableCell key={products[i].name} className={cn("px-4 py-4 align-top whitespace-normal", i === 0 ? "bg-flare/10 font-medium" : "text-muted-foreground")}>
                {cell}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

/** The tables behind tabs. The hidden ones stay in the page, for search engines. */
export function Comparison() {
  return (
    <Tabs defaultValue={COMPARISONS[0].id} className="gap-8">
      <TabsList>
        {COMPARISONS.map(({ id, name }) => (
          <TabsTrigger key={id} value={id} className="px-2 sm:px-4">
            {name}
          </TabsTrigger>
        ))}
      </TabsList>
      {COMPARISONS.map((comparison) => (
        <TabsContent key={comparison.id} value={comparison.id} keepMounted>
          <CompareTable comparison={comparison} />
        </TabsContent>
      ))}
    </Tabs>
  );
}
