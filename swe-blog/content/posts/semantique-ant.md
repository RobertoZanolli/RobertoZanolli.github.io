+++
title = 'introducing semantique ant'
date = 2026-12-21T17:51:57+01:00
draft = false
tags = ['ai', 'ml', 'decision-models', 'open-source']
+++

# introducing semantique ant: lightweight decision models

not every problem in an ai pipeline needs a giant model writing paragraphs of reasoning. a lot of the time you just need a fast, reliable decision over a set of candidates: pick the best option, attach a calibrated probability to it, and decide whether to execute or escalate.

with [semantique-team](https://semantique-team.github.io/), we have been building **semantique ant** — a small family of open-source "system 1" decision models designed exactly for that job.

## the idea

when people talk about llms in production, the default move is often to send every routing, ranking, or selection step to a large generative model. it works, but it is rarely the right tradeoff in terms of footprint, speed, or predictability.

a lightweight decision model flips the framing:

- instead of open-ended generation, it focuses on **candidate scoring and ranking**
- instead of ungrounded confidence, it aims for **calibrated probabilities**
- instead of guessing blindly on hard cases, calibrated scores enable **execute / escalate policies** — handle the clear calls locally, escalate the uncertain ones to a bigger model

## the ant family

right now the family includes two models built on qwen3.5 backbones:

### ant-08b

[`semantique-team/ant-08b`](https://github.com/semantique-team/ant-08b) is built on `Qwen3.5-0.8B` and released under the apache-2.0 license. it is optimized for calibrated candidate scoring, edge deployment, and local-first pipelines where keeping the model small actually matters.

### ant-4b

[`semantique-team/ant-4b`](https://github.com/semantique-team/ant-4b) is the scaled variant built on `Qwen3.5-4B`. it handles text candidate ranking with calibrated probabilities and execute/escalate policies, and comes paired with a fastapi serving layer and a web playground.

## where to find everything

- project overview on this site: [semantique ant](/semantique-ant)
- team page: [semantique-team.github.io](https://semantique-team.github.io/)
- repositories: [ant-08b](https://github.com/semantique-team/ant-08b) and [ant-4b](https://github.com/semantique-team/ant-4b)
- model weights: [huggingface.co/semantique-team](https://huggingface.co/semantique-team)

more notes soon as we keep iterating on the models and tooling.
