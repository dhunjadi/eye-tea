import { openPositions } from "../_data/openPositions";

const JobDetails = async ({ params }: { params: Promise<{ id: string }> }) => {
  const jobId = (await params).id;
  const job = openPositions.find((item) => item.id === jobId);

  return <div>JobDetails {job?.id}</div>;
};

export default JobDetails;
