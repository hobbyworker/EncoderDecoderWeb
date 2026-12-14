// The converting worker's entry: the page never stops while a long input is converted. Built as a piece of its own, the
// encodings inside it, imported by nothing. A project of its own (tsconfig.worker.json), in the worker's library: `self`
// is the worker's scope, and a page's document does not compile here.

import { serveInWorker } from "./converting-protocol";

serveInWorker(self, () => new Promise((resolve) => setTimeout(resolve, 0)));
