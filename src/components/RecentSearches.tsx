import { QueryClient } from '@tanstack/react-query';
import { FaClock, FaUser } from 'react-icons/fa';
import { fetchGithubUser } from '../api/github';

type RecentSearchesProps = {
  users: string[];
  onSelect: (user: string) => void;
};

const RecentSearches = ({ users, onSelect }: RecentSearchesProps) => {
  const queryClient = new QueryClient();

  return (
    <div className="recent-searches">
      <div className="recent-header">
        <FaClock />
        <h3>Recent searches</h3>
      </div>
      <ul>
        {users.map((user) => (
          <li key={user}>
            <button
              onClick={() => onSelect(user)}
              onMouseEnter={() => {
                queryClient.prefetchQuery({
                  queryKey: ['user', user],
                  queryFn: () => fetchGithubUser(user),
                });
              }}
            >
              <FaUser />
              {user}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentSearches;
