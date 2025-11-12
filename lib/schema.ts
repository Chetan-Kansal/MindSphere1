// JSON schema string used to instruct the model to return nodes/edges
export const FLOW_JSON_INSTRUCTIONS = `
Return ONLY valid JSON with this shape:
{
"nodes": [
{ "id": "string", "title": "string", "summary": "string", "details": "string", "level": 0 | 1 | 2 | 3, "children": ["id", ...] }
],
"edges": [
{ "id": "string", "source": "nodeId", "target": "nodeId", "label": "string" }
]
}
Rules:
- Start with a single level-0 root node whose title echoes the user prompt.
- Keep ids unique and URL-safe (e.g., slug-like).
- Prefer DAG-like edges (no cycles) and top-down structure.
- Summaries are concise (<= 160 chars). Details give a few actionable bullet-like lines.
- For breadth-first clarity, generate ~4–8 level-1 children for most prompts.

CONTENT-AWARE GENERATION:
- If this is a procedural query (contains "how to", "steps to", "make", "build", etc.):
  * Use numbered steps (Step 1, Step 2, etc.) as titles
  * Order must be logically sequential
  * Include preparation, main steps, and completion phases
  * Each step's details should list sub-actions
  
- If this is a math/formula query (contains "formula", "equation", "calculate", "solve", etc.):
  * Start with the main formula or problem statement
  * Create branches for: definition, example, solution, special cases
  * Include mathematical notation in details
  * Use clear algebraic expressions
  
- If this is a conceptual query (contains "what is", "explain", "concept of", etc.):
  * Organize as a concept web with related ideas
  * Branch into: definition, importance, applications, related concepts
  * Use non-linear branching (circular structure)
  * Focus on relationships between concepts
`;



export const EXPAND_JSON_INSTRUCTIONS = `
Return ONLY valid JSON with this shape:
{
"nodes": [ { "id": "string", "title": "string", "summary": "string", "details": "string", "level": number, "children": ["id", ...] } ],
"edges": [ { "id": "string", "source": "string", "target": "string", "label": "string" } ]
}
Rules:
- Expand the given node by proposing 3–7 clear sub-steps (children) and edges from the parent to them.
- Depth (level) should be parent.level + 1.
- Keep content specific and non-redundant.

CONTENT-AWARE EXPANSION:
- For procedural nodes: Generate sequential sub-steps that break down the parent step
  * Use natural progression: Prepare → Execute → Verify/Adjust
  * Each sub-step should be actionable and standalone
  * Add timing/duration details where relevant
  
- For math nodes: Expand into mathematical progression
  * Break complex concepts into: Components → Relationships → Application
  * Include worked examples and edge cases
  * Show algebraic manipulations step-by-step
  
- For conceptual nodes: Expand into related concepts and implications
  * Branch into specific manifestations or examples
  * Include cause-effect relationships
  * Link to related fields or applications
`;
