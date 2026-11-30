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

test('only vote scores are hidden; voting controls remain visible', () => {
    const styles = `${voteStyles}\n${commentVoteStyles}`;

    assert.match(styles, /shreddit-vote-animations\s+faceplate-number/);
    assert.doesNotMatch(styles, /(?:^|,)\s*shreddit-vote-animations\s*(?:,|\{)/m);
    assert.doesNotMatch(styles, /button\[upvote\]|button\[downvote\]/);
    assert.doesNotMatch(styles, /display\s*:\s*none|visibility\s*:\s*hidden|pointer-events\s*:\s*none/i);
});

test('post score selectors are scoped to vote widgets', () => {
    assert.match(voteStyles, /\[data-post-click-location=['"]vote['"]\]\s+faceplate-number/);
    assert.match(voteStyles, /\[slot=['"]vote-button['"]\]\s+faceplate-number/);
    assert.doesNotMatch(voteStyles, /shreddit-post\s+\[slot=['"]vote-number['"]\]/);
});

test('comment scores are scoped to the comment vote widget', () => {
    assert.match(commentVoteStyles, /shreddit-vote-animations\s+faceplate-number/);
    assert.match(voteModule, /commentVoteCss\.register\(root\)/);
    assert.match(comments, /registerCommentVoteStyles\(actionRowShadowRoot\)/);
});

test('post vote styles cover existing and dynamically added feed cards', () => {
    assert.match(voteModule, /document\.querySelectorAll\('shreddit-post'\)/);
    assert.match(voteModule, /new MutationObserver/);
    assert.match(voteModule, /node\.querySelectorAll\('shreddit-post'\)/);
    assert.match(voteModule, /dynamic\(\(\) => post\.shadowRoot/);
    assert.match(posts, /registerPostVoteStyles\(shadowRoot\)/);
});

test('post and comment shadow roots are registered only once', () => {
    assert.match(voteModule, /registeredPostRoots\.has\(root\)/);
    assert.match(voteModule, /registeredCommentRoots\.has\(root\)/);
});

test('hide vote scores is enabled by default and exposed in settings', () => {
    assert.match(settings, /HIDE_VOTES\s*=\s*new SettingBoolProperty\(`hideVotes`,\s*true\)/);
    assert.match(settingsWindow, /Hide vote scores/);
});
