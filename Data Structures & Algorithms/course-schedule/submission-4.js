class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses, prerequisites) {
        //need to know all pre-req, or the held "locks" for each class
        // then we can search for each course's lock and see if another
        // course holds itself (or a diff prereq) as a lock
        // which means a cycle = deadlock, cannot finish
        const preMap = new Map();
        for (let i = 0; i < numCourses; i++) {
            preMap.set(i, []);
        }
        for (const [crs, preq] of prerequisites) {
            preMap.get(crs).push(preq);
        }

        const visitedPath = new Set();

        // if can complete course preqs
        function dfs(crs) {
            if (visitedPath.has(crs)) {
                return false;
            }
            if (preMap.get(crs).length === 0) {
                return true;
            }
            visitedPath.add(crs);

            const preqs = preMap.get(crs);
            for (const req of preqs) {
                if (!dfs(req)) {
                    return false;
                }
            }

            //backtrack and remove prereqs to mark this class as fully compl
            // in case future classes need it as a preq
            visitedPath.delete(crs);
            preMap.set(crs, []);
            return true;
        }

        for (let i = 0; i < numCourses; i++) {
            if (!dfs(i)) return false;
        }

        return true;
    }
}
