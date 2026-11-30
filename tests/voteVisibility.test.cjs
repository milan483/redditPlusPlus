const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

function readSource(path) {
    return readFileSync(join(__dirname, '..', path), 'utf8');
}

const voteStyles = readSource('src/modules/voteVisibility.less');
const commentVoteStyles = readSource('src/modules/commentVoteVisibility.less');
const voteModule = readSource('src/modules/voteVisibility.ts');
const posts = readSource('src/modules/posts/posts.ts');
const comments = readSource('src/modules/comments/comments.ts');
const settings = readSource('src/modules/settings/settings.ts');
const settingsWindow = readSource('src/modules/settings/settingsWindow.ts');

test('vote controls are visually hidden without disabling interaction', () => {
    assert.match(voteStyles, /shreddit-vote-animations/);
    assert.match(voteStyles, /button\[upvote\]/);
    assert.match(voteStyles, /button\[downvote\]/);
    assert.match(voteStyles, /opacity:\s*0\s*!important/);
    assert.match(voteStyles, /shreddit-vote-animations:focus-within/);
    assert.match(voteStyles, /opacity:\s*1\s*!important/);
    assert.doesNotMatch(voteStyles, /display\s*:\s*none|visibility\s*:\s*hidden|pointer-events\s*:\s*none/i);
});

test('post vote scores are hidden through the dedicated score slot', () => {
    assert.match(voteStyles, /shreddit-post\s+\[slot=['"]vote-number['"]\]/);
});
test('comment scores are hidden in the comment action-row shadow root', () => {
    assert.match(commentVoteStyles, /faceplate-number/);
    assert.match(voteModule, /commentVoteCss\.register\(root\)/);
    assert.doesNotMatch(commentVoteStyles, /display\s*:\s*none|visibility\s*:\s*hidden|pointer-events\s*:\s*none/i);
});

test('post and comment shadow roots receive the vote styles', () => {
    assert.match(posts, /registerPostVoteStyles\(shadowRoot\)/);
    assert.match(comments, /registerCommentVoteStyles\(actionRowShadowRoot\)/);
});

test('hide votes is enabled by default and exposed in settings', () => {
    assert.match(settings, /HIDE_VOTES\s*=\s*new SettingBoolProperty\(`hideVotes`,\s*true\)/);
    assert.match(settingsWindow, /settings\.HIDE_VOTES/);
});
