import { Card } from '@/components/ui/card';

function PrintCard({ children }: { children: React.ReactNode }) {
  return (
    <Card className="bg-white text-black w-[148mm] h-[180mm] mx-auto p-6 shadow-md border print:shadow-none print:border-none print:h-auto print:w-full rounded-md">
      {children}
    </Card>
  );
}

export default PrintCard;
