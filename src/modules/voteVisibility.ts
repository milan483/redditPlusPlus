import { MAX_LOAD_LAG } from '../defines';
import { dynamic } from '../utils/dynamic';
import { CustomCSS } from './customCSS';
import { settings } from './settings/settings';

import commentStyle from './commentVoteVisibility.less';
import recentPostStyle from './recentPostVoteVisibility.less';
import style from './voteVisibility.less';

const voteCss = new CustomCSS();
const commentVoteCss = new CustomCSS();
const recentPostVoteCss = new CustomCSS();
const registeredPostRoots = new WeakSet<ShadowRoot>();
const registeredCommentRoots = new WeakSet<ShadowRoot>();
const pendingPosts = new WeakSet<Element>();
const pendingCommentActionRows = new WeakSet<Element>();

if (settings.HIDE_VOTES.isEnabled()) {
    voteCss.addStyle(style);
    voteCss.register(document);

    commentVoteCss.addStyle(commentStyle);
    recentPostVoteCss.addStyle(recentPostStyle);
    recentPostVoteCss.register(document);

    document.querySelectorAll('shreddit-post').forEach(registerPostElement);
    document.querySelectorAll('shreddit-comment-action-row').forEach(registerCommentActionRow);

    const voteWidgetObserver = new MutationObserver(mutations => {
        for (const mutation of mutations) {
            for (const node of mutation.addedNodes) {
                registerPostsInNode(node);
                registerCommentActionRowsInNode(node);
            }
        }
    });

    voteWidgetObserver.observe(document, { childList: true, subtree: true });
}

function registerPostsInNode(node: Node) {
    if (!(node instanceof Element)) return;

    if (node.matches('shreddit-post')) {
        registerPostElement(node);
    }

    node.querySelectorAll('shreddit-post').forEach(registerPostElement);
}

function registerCommentActionRowsInNode(node: Node) {
    if (!(node instanceof Element)) return;

    if (node.matches('shreddit-comment-action-row')) {
        registerCommentActionRow(node);
    }

    node.querySelectorAll('shreddit-comment-action-row').forEach(registerCommentActionRow);
}

function registerCommentActionRow(actionRow: Element) {
    if (pendingCommentActionRows.has(actionRow)) return;

    pendingCommentActionRows.add(actionRow);

    dynamic(() => actionRow.shadowRoot, MAX_LOAD_LAG * 4).then(root => {
        pendingCommentActionRows.delete(actionRow);

        if (root) {
            registerCommentVoteStyles(root);
        }
    });
}

function registerPostElement(post: Element) {
    if (pendingPosts.has(post)) return;

    pendingPosts.add(post);

    dynamic(() => post.shadowRoot, MAX_LOAD_LAG * 4).then(root => {
        pendingPosts.delete(post);

        if (root) {
            registerPostVoteStyles(root);
        }
    });
}

export function registerPostVoteStyles(root: ShadowRoot) {
    if (settings.HIDE_VOTES.isDisabled() || registeredPostRoots.has(root)) return;

    registeredPostRoots.add(root);
    voteCss.register(root);
}

export function registerCommentVoteStyles(root: ShadowRoot) {
    if (settings.HIDE_VOTES.isDisabled() || registeredCommentRoots.has(root)) return;

    registeredCommentRoots.add(root);
    commentVoteCss.register(root);
}
