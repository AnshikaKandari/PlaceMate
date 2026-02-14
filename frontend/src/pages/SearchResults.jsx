import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { mockOpportunities } from "../data/mockData";
import { Calendar, Users, ArrowRight } from "lucide-react";

const SearchResults = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const q = params.get("query") || "";

  const [searchTerm, setSearchTerm] = useState(q);

  useEffect(() => {
    setSearchTerm(q);
  }, [q]);

  const filtered = mockOpportunities.filter((opp) => {
    const term = searchTerm.toLowerCase();
    return (
      opp.title.toLowerCase().includes(term) ||
      opp.company.toLowerCase().includes(term) ||
      opp.requirements.some((r) => r.toLowerCase().includes(term))
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-2xl font-bold mb-6">Search results for "{searchTerm}"</h1>

      {filtered.length === 0 ? (
        <div className="text-gray-600">No results found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((opp) => (
            <div key={opp.id} className="bg-white rounded-xl shadow p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-purple-600 uppercase">
                  {opp.type}
                </span>
                <span className="text-sm text-gray-500">
                  {new Date(opp.deadline).toLocaleDateString()}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {opp.title}
              </h3>
              <p className="text-gray-600 mb-3">{opp.company}</p>

              <div className="flex items-center text-sm text-gray-500 mb-4">
                <Users className="w-4 h-4 mr-1" />
                <span>{opp.location}</span>
              </div>

              <Link
                to={`/opportunity/${opp.id}`}
                className="w-full bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700 transition-colors block"
              >
                View
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResults;
