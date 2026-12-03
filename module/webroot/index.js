import { codeFence, initPage, renderCode } from './js/utils.js';

const agentSkillCode = `
npx skills add KOWX712/kernelsu-alt
`;

const prerequisiteCode = `
# Package from official KernelSU
npm i kernelsu

# Alternative
npm i kernelsu-alt
`;

document.addEventListener('DOMContentLoaded', () => {
    initPage();
    renderCode(document.getElementById('catalogAgentSkillCode'), codeFence(agentSkillCode, 'bash'));
    renderCode(document.getElementById('catalogPrerequisiteCode'), codeFence(prerequisiteCode, 'bash'));
});
