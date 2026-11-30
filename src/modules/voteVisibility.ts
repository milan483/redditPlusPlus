import { MAX_LOAD_LAG } from '../defines';
import { dynamic } from '../utils/dynamic';
import { CustomCSS } from './customCSS';
import { settings } from './settings/settings';

import commentStyle from './commentVoteVisibility.less';
import style from './voteVisibility.less';

const voteCss = new CustomCSS();
const commentVoteCss = new CustomCSS();
const registeredPostRoots = new WeakSet<ShadowRoot>();
const registeredCommentRoots = new WeakSet<ShadowRoot>();
const pendingPosts = new WeakSet<Element>();

if (settings.HIDE_VOTES.isEnabled()) {
    voteCss.addStyle(style);
    voteCss.register(document);

    commentVoteCss.addStyle(commentStyle);

    document.querySelectorAll('shreddit-post').forEach(registerPostElement);

    const postObserver = new MutationObserver(mutations => {
        for (const mutation of mutations) {
            for (const node of mutation.addedNodes) {
                registerPostsInNode(node);
            }
        }
    });

    postObserver.observe(document, { childList: true, subtree: true });
}

function registerPostsInNode(node: Node) {
    if (!(node instanceof Element)) return;

    if (node.matches('shreddit-post')) {
        registerPostElement(node);
    }

    node.querySelectorAll('shreddit-post').forEach(registerPostElement);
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
    voteCss.register(root);
    commentVoteCss.register(root);
}
