// url: https://leetcode.com/problems/longest-substring-without-repeating-characters/

// Accomplish this with a "moving window" that tracks the
// size of the longest window

/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstringOld = function (s) {

  let left = 0 // left "edge" of the window
  let right = 0 //right "edge" of the window
  let longestLength = 0
  let currentLength = 0
  const characterIndices = {} // dict to track the indices of seen characters

  while (right < s.length) {

    const character = s[right]

    // if we've seen this character already
    if (characterIndices[character] !== undefined) {

      // move the left edge up past the last seen index
      // for the duplicate aka push the duplicate out
      // of the left side of the window
      // (and check that left doesn't move backwards)
      let newLeft = characterIndices[character] + 1
      left = newLeft > left ? newLeft : left

      //update the index
      characterIndices[character] = right

      // update the lengths
      if (currentLength > longestLength) {
        longestLength = currentLength
      }

      // reset the current length
      currentLength = right - left + 1
    } else {
      // track the index of the character
      characterIndices[character] = right

      // update current length
      currentLength++
    }

    // increment right to the next character
    right++
  }

  // check the last current length
  if (currentLength > longestLength) {
    longestLength = currentLength
  }

  return longestLength
}

console.log(lengthOfLongestSubstring(''))
console.log(lengthOfLongestSubstring(' '))
console.log(lengthOfLongestSubstring('b'))
console.log(lengthOfLongestSubstring('bb'))
console.log(lengthOfLongestSubstring("bbbbb"))
console.log(lengthOfLongestSubstring('abc'))
console.log(lengthOfLongestSubstring("abcabcbb"))
console.log(lengthOfLongestSubstring("pwwkew"))
console.log(lengthOfLongestSubstring('dvdfn'))