// https://leetcode.com/problems/implement-trie-prefix-tree/

class TrieNode {
  letter: string
  endOfWord: boolean
  children: TrieNode[]
  constructor(val: string, endOfWord?: boolean, children?: TrieNode[]) {
    this.letter = val;
    this.endOfWord = endOfWord ?? false;
    this.children = children ?? [];
  }
}

class Trie {
  alphabet: (TrieNode | null)[]
  alphabetOffset: number
  constructor() {
    this.alphabet = new Array(26).fill(null);
    this.alphabetOffset = 'a'.charCodeAt(0);
  }

  insert(word: string): void {
    const root = this.getRootLetter(word);

    if (!root) {
      this.insertEntireWord(word);
      return;
    }

    let currentNode: TrieNode | null = root;
    let nextNode: TrieNode | null = currentNode;
    let i = 0;
    while (i < word.length && nextNode !== null) {
      i++;
      currentNode = nextNode;
      const nextLetter = word[i];
      nextNode = currentNode.children
        .find(n => n !== null && n.letter === nextLetter) ?? null;
    }

    while (i < word.length) {
      const newNode = new TrieNode(word[i]);
      currentNode.children.push(newNode);
      currentNode = newNode;
      i++;
    }
    currentNode.endOfWord = true;
  }

  insertEntireWord(word: string) {
    const rootNode = new TrieNode(word[0]);
    this.alphabet[word.charCodeAt(0) - this.alphabetOffset] = rootNode;
    let currentNode = rootNode;
    for (let i = 1; i < word.length; i++) {
      const newNode = new TrieNode(word[i]);
      currentNode.children.push(newNode);
      currentNode = newNode;
    }

    currentNode.endOfWord = true;
  }

  search(word: string): boolean {
    const rootNode = this.getRootLetter(word);
    if (!rootNode) return false;

    let currentNode = rootNode;
    for (let i = 1; i < word.length; i++) {
      const nextLetter = word[i];
      const nextNode = currentNode.children.find(n => n.letter === nextLetter)
      if (!nextNode) {
        return false;
      }
      currentNode = nextNode;
    }

    return currentNode.endOfWord;
  }

  startsWith(prefix: string): boolean {
    const rootNode = this.getRootLetter(prefix);
    if (!rootNode) return false;

    let currentNode = rootNode;
    for (let i = 1; i < prefix.length; i++) {
      const nextLetter = prefix[i];
      const nextNode = currentNode.children.find(n => n.letter === nextLetter)
      if (!nextNode) {
        return false;
      }
      currentNode = nextNode;
    }

    return true;
  }

  getRootLetter(letter: string): TrieNode | null {
    return this.alphabet[letter.charCodeAt(0) - this.alphabetOffset];
  }
}

/**
 * Your Trie object will be instantiated and called as such:
 * var obj = new Trie()
 * obj.insert(word)
 * var param_2 = obj.search(word)
 * var param_3 = obj.startsWith(prefix)
 */