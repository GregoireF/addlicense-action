// SPDX-License-Identifier: Apache-2.0T
// Copyright 2026 Grégoire Favreau
'use strict';

/** @type {import('@commitlint/types').UserConfig} */
module.exports = {
  extends: ['@gregoiref/commitlint-config'],
  rules: {
    'scope-enum': [2, 'always', ['action', 'ci', 'deps', 'release', 'docs']],
  },
};
