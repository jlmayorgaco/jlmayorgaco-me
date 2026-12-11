import cv from '../../../data/public-cv.json';
import { CONTACT } from '../../config';
import type { CommandDefinition } from '../commandRegistry';
import { registerCommand, TERMINAL_DIVIDER } from '../commandRegistry';
import { getCommand } from '../commandRegistry';

const ASCII_HEADER = `
     ██╗██╗     ███╗   ███╗████████╗
     ██║██║     ████╗ ████║╚══██╔══╝
     ██║██║     ██╔████╔██║   ██║   
██   ██║██║     ██║╚██╔╝██║   ██║   
╚█████╔╝███████╗██║ ╚═╝ ██║   ██║   
 ╚════╝ ╚══════╝╚═╝     ╚═╝   ╚═╝   
`.trim();

const whoamiCommand: CommandDefinition = {
  aliases: ['whoami', 'cat profile', 'profile'],
  description: 'Display comprehensive CV and identity',
  category: 'identity',
  execute: () => ({ output: [ASCII_HEADER, cv.name, cv.views.engineering.summary, '/cv/'].join('\n\n'), action: 'none' }),
};

const aboutCommand: CommandDefinition = {
  aliases: ['about', 'cv detailed', 'cv full'],
  description: 'Detailed CV with full experience',
  category: 'identity',
  execute: () => ({ output: [cv.name, cv.views.engineering.summary, cv.views.research.summary, '/cv/research/'].join('\n\n'), action: 'none' }),
};

const clearCommand: CommandDefinition = {
  aliases: ['clear', 'cls'],
  description: 'Clear terminal output',
  category: 'system',
  execute: () => ({ output: '__CLEAR__', action: 'none' }),
};

const helpCommand: CommandDefinition = {
  aliases: ['help', '?'],
  description: 'Show available commands',
  category: 'system',
  execute: () => {
    const categories = [
      { name: 'Identity & CV', cmds: ['whoami', 'about', 'cv skills', 'cv projects', 'cv contact', 'cv timeline', 'cv'] },
      { name: 'Content', cmds: ['projects', 'papers', 'research', 'contact', 'stack'] },
      { name: 'Navigation', cmds: ['cd', 'open', 'search', 'tags', 'tag', 'history'] },
      { name: 'System', cmds: ['ls', 'pwd', 'status', 'map', 'run system', 'clear', 'help'] },
      { name: 'Visual', cmds: ['theme', 'accent', 'layout', 'shuffle', 'reset', 'focus', 'chaos', 'stabilize', 'flip'] },
      { name: 'ASCII', cmds: ['drone', 'fpga', 'ml', 'drone fly', 'fpga boot'] },
      { name: 'Research', cmds: ['rocof', 'consensus', 'swarm', 'low-inertia', 'openfreqbench'] },
      { name: 'Easter Eggs', cmds: ['neofetch', 'build', 'cowsay', 'fortune', 'flip', 'matrix', 'hackerman'] },
    ];
    
    let help = `Available commands:\n${TERMINAL_DIVIDER}\n`;
    
    for (const cat of categories) {
      const cmds = cat.cmds.map(c => {
        const def = getCommand(c);
        return def ? `  ${c.padEnd(16)} - ${def.description}` : `  ${c}`;
      }).join('\n');
      help += `\n${cat.name}\n${cmds}\n`;
    }
    
    return { output: help, action: 'none' };
  },
};

const echoCommand: CommandDefinition = {
  aliases: ['echo', 'print'],
  description: 'Print text to terminal',
  category: 'system',
  execute: (args) => ({
    output: args.join(' ') || '',
    action: 'none',
  }),
};

const dateCommand: CommandDefinition = {
  aliases: ['date', 'time', 'now'],
  description: 'Show current date and time',
  category: 'system',
  execute: () => {
    const now = new Date();
    return {
      output: `${now.toUTCString()}\nLocal: ${now.toLocaleString()}`,
      action: 'none',
    };
  },
};

const cvSkillsCommand: CommandDefinition = {
  aliases: ['cv skills', 'skills', 'tech stack'],
  description: 'Display technical skills matrix',
  category: 'identity',
  execute: (_args, data) => ({ output: data.techStack.join(' · '), action: 'none' }),
};

const cvProjectsCommand: CommandDefinition = {
  aliases: ['cv projects', 'projects overview', 'portfolio cv'],
  description: 'Display key project highlights',
  category: 'identity',
  execute: (_args, data) => ({ output: data.projects.map(p => p.title + ' — /projects/' + p.id + '/').join('\n'), action: 'none' }),
};

const cvContactCommand: CommandDefinition = {
  aliases: ['cv contact', 'contact info', 'reach me'],
  description: 'Display contact information',
  category: 'identity',
  execute: () => ({ output: [CONTACT.email, CONTACT.github, CONTACT.linkedin].join('\n'), action: 'none' }),
};

const cvTimelineCommand: CommandDefinition = {
  aliases: ['cv timeline', 'experience timeline', 'career'],
  description: 'Display career timeline',
  category: 'identity',
  execute: () => ({ output: cv.views.engineering.roles.map(r => [r.start + ' – ' + r.end, r.employer, r.title, r.scope].join(' · ')).join('\n'), action: 'none' }),
};

const cvCommand: CommandDefinition = {
  aliases: ['cv'],
  description: 'CV management commands',
  category: 'identity',
  execute: (args) => {
    const subcommand = args[0]?.toLowerCase();
    
    if (!subcommand) {
      return {
        output: `CV Command Manager
${'═'.repeat(70)}

Available CV commands:
  cv              - Show this help
  whoami          - Quick CV overview
  about           - Detailed full CV
  cv skills       - Technical skills matrix
  cv projects     - Key projects & achievements
  cv contact      - Contact information
  cv timeline     - Career timeline

Try: whoami or cv skills`,
        action: 'none',
      };
    }

    // These are handled by their respective commands
    return {
      output: `Use the specific command instead:
  'cv skills'     → use: skills
  'cv projects'   → use: cv projects
  'cv contact'    → use: cv contact
  'cv timeline'   → use: cv timeline

Or try: whoami (for full overview)`,
      action: 'none',
    };
  },
};

export function registerCoreCommands() {
  registerCommand(whoamiCommand);
  registerCommand(aboutCommand);
  registerCommand(cvSkillsCommand);
  registerCommand(cvProjectsCommand);
  registerCommand(cvContactCommand);
  registerCommand(cvTimelineCommand);
  registerCommand(cvCommand);
  registerCommand(clearCommand);
  registerCommand(helpCommand);
  registerCommand(echoCommand);
  registerCommand(dateCommand);
}
