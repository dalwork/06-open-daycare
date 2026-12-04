export function PageContainer({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[760px] px-5 pt-7 pb-20 sm:px-8 lg:px-10 lg:pt-[34px] lg:pb-20">
      {children}
    </div>
  );
}
