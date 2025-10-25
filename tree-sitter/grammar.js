/**
 * @file Time tracking language.
 * @author Tristan M Barrow <tristanmarkbarrow@gmail.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: "time_track",

  rules: {
    // TODO: add the actual grammar rules
    source_file: $ => "hello"
  }
});
