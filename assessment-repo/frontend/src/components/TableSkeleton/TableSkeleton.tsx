type TableSkeletonProps = {
  theme: 'light' | 'dark';
};

const TableSkeleton = ({ theme }: TableSkeletonProps) => {

  const headerBg = theme === 'light' ? 'bg-gray-50' : 'bg-gray-900';
  const borderColor = theme === 'light' ? 'divide-gray-200' : 'divide-gray-700';
  const skeletonBg = theme === 'light' ? 'bg-gray-200' : 'bg-gray-700';
  const rowBg = theme === 'light' ? 'bg-white' : 'bg-gray-800';

  return (
    <div className="animate-pulse">
      <div className="overflow-x-auto">
        <table className={`min-w-full divide-y ${borderColor}`}>
          <thead className={headerBg}>
            <tr>
              {[...Array(7)].map((_, i) => (
                <th key={i} className="px-6 py-3">
                  <div className={`h-4 rounded w-3/4 ${skeletonBg}`}></div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className={`${rowBg} divide-y ${borderColor}`}>
            {[...Array(5)].map((_, i) => (
              <tr key={i}>
                {[...Array(7)].map((_, j) => (
                  <td key={j} className="px-6 py-4 whitespace-nowrap">
                    <div className={`h-4 rounded ${skeletonBg}`}></div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TableSkeleton;
