// ~/instagram-next/types/import-check.ts
// Post에서 username만 골라 타입이 맞는지 확인한다.
import type { Post } from './post.ts';

const post: Pick<Post, 'username'> = { username: 'minji' };

console.log(post.username);