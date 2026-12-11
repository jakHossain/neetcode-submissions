/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {

    isSameTree(root, cmp) {
        let toVisit = [[root, cmp]];
        while (toVisit.length > 0) {
            const [l, r] = toVisit.pop();
            if (!l  && !r) continue;
            if (l && r && l.val === r.val) {
                toVisit.push([l.left, r.left]);
                toVisit.push([l.right, r.right]);
            } else {
                return false;
            }
        }

        return true;
    }

    /**
     * @param {TreeNode} root
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSubtree(root, subRoot) {
        //find common root
        if (subRoot === null) {
            return true;
        }

        let toVisit = [root];
        while (toVisit.length > 0) {
            const curr = toVisit.pop();
            if (!curr) return false;

            if (curr.val === subRoot.val && this.isSameTree(curr, subRoot)) {
                return true;
            } else {
                if (curr.right) toVisit.push(curr.right);
                if (curr.left) toVisit.push(curr.left);
            }
            console.log(toVisit)
        }

        return false;
    }
}
