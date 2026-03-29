import MarketingHeader from "@/components/marketing/MarketingHeader";
import MarketingFooter from "@/components/marketing/MarketingFooter";

export default function MarketingLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="marketing-theme min-h-screen flex flex-col">
            <MarketingHeader />
            <main className="flex-grow pt-20">
                {children}
            </main>
            <MarketingFooter />
        </div>
    );
}
