const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

function readSource(path) {
    return readFileSync(join(__dirname, '..', path), 'utf8');
}

const voteStyles = readSource('src/modules/voteVisibility.less');
const commentVoteStyles = readSource('src/modules/commentVoteVisibility.less');
const recentPostVoteStyles = readSource('src/modules/recentPostVoteVisibility.less');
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

test('Recent Posts hides its upvote score without hiding the comment count', () => {
    assert.match(recentPostVoteStyles, /\.text-secondary-plain-weak\.text-12\s*>\s*faceplate-number:first-of-type/);
    assert.match(recentPostVoteStyles, /opacity\s*:\s*0\s*!important/);
    assert.doesNotMatch(recentPostVoteStyles, /faceplate-number:nth-of-type\(2\)|faceplate-number:not\(:first-of-type\)/);
});

test('Recent Posts styles are registered in the document light DOM', () => {
    assert.match(voteModule, /recentPostVoteCss\.addStyle\(recentPostStyle\)/);
    assert.match(voteModule, /recentPostVoteCss\.register\(document\)/);
    assert.doesNotMatch(voteModule, /recentPosts\.shadowRoot|registerRecentPostsElement/);
});

test('profile Overview comment action rows receive vote styles', () => {
    assert.ok(voteModule.includes("document.querySelectorAll('shreddit-comment-action-row')"));
    assert.ok(voteModule.includes('registerCommentActionRowsInNode(node)'));
    assert.ok(voteModule.includes("node.matches('shreddit-comment-action-row')"));
    assert.ok(voteModule.includes("node.querySelectorAll('shreddit-comment-action-row')"));
    assert.ok(voteModule.includes('dynamic(() => actionRow.shadowRoot'));
    assert.ok(voteModule.includes('registerCommentVoteStyles(root)'));
});

test('post and comment shadow roots are registered only once', () => {
    assert.match(voteModule, /registeredPostRoots\.has\(root\)/);
    assert.match(voteModule, /registeredCommentRoots\.has\(root\)/);
});

test('hide vote scores is enabled by default and exposed in settings', () => {
    assert.match(settings, /HIDE_VOTES\s*=\s*new SettingBoolProperty\(`hideVotes`,\s*true\)/);
    assert.match(settingsWindow, /Hide vote scores/);
    assert.match(settingsWindow, /Recent Posts/);
    assert.match(settingsWindow, /profile Overview/);
});
