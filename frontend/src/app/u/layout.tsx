import AuthenticatedLayout from "@/components/layouts/authenticated-layout";
import { DialogProvider } from "@/components/providers/dialog-provider";
import { QueryProvider } from "@/components/providers/query-provider";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthenticatedLayout>
      <QueryProvider>
        {children}
        <DialogProvider />
      </QueryProvider>
    </AuthenticatedLayout>
  );
}
