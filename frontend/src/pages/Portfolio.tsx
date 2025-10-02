import PortfolioCard from "../components/PortfolioCard";
import { useQuery } from "@apollo/client/react";
import { GET_PORTFOLIOS } from "@/graphql/queries";
import type { PortfolioProject } from "@/types";

export default function Portfolio() {
  const { loading, error, data } = useQuery(GET_PORTFOLIOS);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const projects = data?.portfolios as PortfolioProject;

  return (
    <div className="max-w-7xl mx-auto mt-10 px-4">
      <h2 className="text-3xl font-bold mb-6">My Projects</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project: any) => (
          <PortfolioCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
