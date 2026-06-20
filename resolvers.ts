import { searchWorks, getWork } from "./services/crossref.service.js";

export const resolvers = {
    Query: {
        works: async (
            _: any,
            args: {
                query: string;
                rows?: number;
                cursor: string;
            }
        ) => {

            const result = await searchWorks(
                args.query,
                args.rows,
                args.cursor,
            );

            return {
                totalResults: result["total-results"],
                nextCursor: result["next-cursor"],
                items: result.items
            };
        },
        work: async (
            _: any,
            args: { doi: string }
        ) => {
            const result = await getWork(args.doi)
            return { message: result.message }
        }
    }
};