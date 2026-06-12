import ListDataTable from '../components/ListDataTable';
import useListViewModel from '../view-models/useListViewModel';
import type { activityLogSchema } from '../schema/activityLog.schema';

const ListView = () => {
  const { table, activityLogsResponse } = useListViewModel();

  return (
    <>
      {/*  Data Table */}
      <div className="w-full overflow-x-auto">
        <ListDataTable<typeof activityLogSchema>
          table={table}
          loading={activityLogsResponse.isLoading}
        />
      </div>
    </>
  );
};

export default ListView;
