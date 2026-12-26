/**
 * Runs in the browser before anything is sent, and again on the server before
 * anything reaches the AI. It errs on the side of showing help.
 */
const RISK =
  /suicid|kill (myself|me|him|her|them|my|someone)|killing myself|end(ing)? (my|his|her|their) (own )?life|take (my|his|her|their) (own )?life|end it all|(don'?t|do not|doesn'?t|does not) want to (live|be alive|be here|wake up|exist)|want(s|ed)? to (die|disappear)|wish(es)? (i|he|she|they) (was|were) dead|better off (dead|without me)|no reason to live|(hurt|harm|cut|cutting)(ing)? (myself|himself|herself|themsel)|self[- ]?harm|overdos|took too many|(hurt|hurting) (someone|somebody|him|her|them)\b|being abused|(hits|hitting|beats|beating|hurts|hurting) me|not safe|unsafe at home|hearing voices/i;

export const isRisky = (text: string) => RISK.test(text.replace(/[\u2018\u2019]/g, "'"));
