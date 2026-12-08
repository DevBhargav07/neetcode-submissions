class Solution {
    /**
     * @param {number[]} asteroids
     * @return {number[]}
     */
    asteroidCollision(asteroids) {
        const stack = [];
        for (let a of asteroids) {
            let alive = true;
            while ( alive && a < 0 && stack && stack[stack.length-1] > 0){
                if (stack[stack.length-1] < -a) stack.pop();
                else if (stack[stack.length-1] === -a) {
                    stack.pop();
                    alive = false;
                } else alive = false;
            }
            if (alive){
                stack.push(a);
            }
        }
        return stack;
    }
}
