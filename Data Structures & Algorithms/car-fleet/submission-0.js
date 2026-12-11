class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        const map = {};
        for (let i = 0; i < position.length; i++) {
            const diff = target - position[i];
            const timeToTarget = diff/speed[i];
            map[timeToTarget] = map[timeToTarget] ? map[timeToTarget] +1:  1;
        }

        return Object.keys(map).length;

    }
}
