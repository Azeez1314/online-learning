import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="px-10 py-28 text-center max-w-3xl mx-auto">
        <h1 className="text-5xl font-bold text-gray-900 leading-tight">
          Empower Learning for Parents, Students, and Educators
        </h1>
        <p className="mt-6 text-gray-600 text-lg">
          A modern online learning platform offering schedules, progress
          tracking, messaging, assignments, and more — all in one easy-to-use
          dashboard.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <Button className="px-8 py-6 text-lg bg-blue-600 hover:bg-blue-700">
            Get Started
          </Button>
          <Button
            variant="outline"
            className="px-8 py-6 text-lg border-blue-600 text-blue-600 hover:bg-blue-50"
          >
            Learn More
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-10 py-20 bg-white">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why Choose Our Platform?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <FeatureCard
            title="Track Progress"
            description="Parents and students can monitor learning progress with clear analytics and real-time updates."
          />
          <FeatureCard
            title="Daily Schedule"
            description="Stay organized with a built-in schedule for classes, assignments, and tutoring sessions."
          />
          <FeatureCard
            title="Collaborate Easily"
            description="Communicate seamlessly through an integrated messaging system for parents, students, and tutors."
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-10 py-24 text-center bg-gray-50">
        <h2 className="text-4xl font-bold text-gray-900">
          Start Your Learning Journey Today
        </h2>
        <p className="mt-4 text-gray-600 text-lg">
          Join thousands of families and educators using our platform to improve
          learning outcomes.
        </p>

        <Button className="mt-10 px-10 py-6 text-lg bg-blue-600 hover:bg-blue-700">
          Create Account
        </Button>
      </section>
    </div>
  );
}

/* --- Feature Card Component --- */
function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="p-8 bg-gray-50 rounded-2xl shadow">
      <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
      <p className="mt-3 text-gray-600">{description}</p>
    </div>
  );
}
