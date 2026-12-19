class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses, prerequisites) {
        const courseChecklist = new Map();

        for (let i = 0; i< numCourses; i++) {
            courseChecklist.set(i, []);
        }

        for (let [crs, pre] of prerequisites) {
            courseChecklist.get(crs).push(pre);
        }
       
        // sotres [course]: [all preqs]
        // if [course]: [], then checked off, no cycle in that path

        //traverses and returns true if course can be taken/preqs done
        const visitPath = new Set();

        function dfs(courseNum) {
            if (visitPath.has(courseNum)){
                return false;
            }

            const reqs = courseChecklist.get(courseNum);
            if (!reqs || reqs.length === 0) {
                return true;
            }

            visitPath.add(courseNum);
            for (const pre of reqs) {
                if(!dfs(pre)) {
                    return false;
                }
            }

            visitPath.delete(courseNum);//course path completed, shouldn't be visited again
            courseChecklist.set(courseNum, []);
            return true;
        }

        for (let i = 0; i < numCourses; i++) {
            if (!dfs(i)){
                return false;
            }
        }
        return true;
    }
}
