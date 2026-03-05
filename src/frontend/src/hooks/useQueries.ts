import { useQuery } from "@tanstack/react-query";
import type { FirmStats } from "../backend.d";
import { useActor } from "./useActor";

export function useGetFirmStats() {
  const { actor, isFetching } = useActor();
  return useQuery<FirmStats>({
    queryKey: ["firmStats"],
    queryFn: async () => {
      if (!actor) {
        return {
          yearsOfExperience: BigInt(15),
          projectsCompleted: BigInt(200),
          clientsCount: BigInt(150),
          awards: BigInt(12),
        };
      }
      return actor.getFirmStats();
    },
    enabled: !isFetching,
    staleTime: 1000 * 60 * 10,
  });
}
