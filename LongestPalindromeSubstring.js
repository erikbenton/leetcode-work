// url: https://leetcode.com/problems/longest-palindromic-substring/submissions/1808940854/
// accomplish this by going through each character in the string and "expanding around the middle/pivot character"
// checking if the new characters in the expansion match each other.
// Need to take into account that the "middle" can be sequential characters: 'abbbbbbc'

/**
 * @param {string} s
 * @return {string}
 */
var longestPalindrome = function (s) {
  let maxLength = 1
  let middle = 0
  let indices = [0, 0]

  while (middle < s.length) {
    let left = middle
    let right = middle
    let currentLength = 1 // always going to be at least 1

    // get all of sequential characters in the middle of the palindrome
    // eg: the 'b's in 'abbbbc'
    while (right + 1 < s.length && s[middle] === s[right + 1]) {
      right += 1
      currentLength++
    }

    // left > 0 since it will be immediately shifted -1 (to the left)
    while (left > 0 && right < s.length) {
      // shift to the next characters
      left -= 1
      right += 1

      // check if the characters are equal
      if (s[left] === s[right]) {
        // increase the length by 2 accounting for both characters
        currentLength += 2
      } else {
        // unshift the indices if the letters didn't match
        left += 1
        right -= 1

        // not a palindrome, stop the inner loop
        break
      }
    }

    // check if it's the longest palidrome yet
    if (currentLength > maxLength) {

      // update the new maxLength
      maxLength = currentLength

      // update substring indices
      indices = [left, right]
    }

    // go to the next 'middle' for a palidrome
    middle++
  }

  // return the substring, offset right + 1
  // since substring end index is 'not inclusive'
  return s.substring(indices[0], indices[1] + 1)
};

console.log(longestPalindrome("babad"))
console.log(longestPalindrome("cbbd"))
console.log(longestPalindrome("ccc"))
console.log(longestPalindrome("aba"))
console.log(longestPalindrome("cbbd"))