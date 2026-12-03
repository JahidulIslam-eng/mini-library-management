type User = {
  id: number;
  name: string;
  email: string;
};

type WelcomeSectionProps = {
  user: User | null;
};

export default function WelcomeSection({
  user,
}: WelcomeSectionProps) {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">
        Dashboard Overview
      </h1>

      <p className="mt-1 text-sm text-slate-500">
        Welcome back, {user?.name}!
      </p>

     
    </div>
  );
}
