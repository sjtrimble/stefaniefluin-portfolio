import { Component } from '@angular/core';
import {
  LucideDynamicIcon,
  LucidePlayingCardsFan,
  LucideTvMinimalPlay,
  LucideHeartHandshake,
  type LucideIcon
} from '@lucide/angular';

interface ProjectCard {
  title: string;
  description: string;
  tags: string[];
  link: string;
  icon: LucideIcon;
}

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [LucideDynamicIcon],
  templateUrl: './about-page.component.html'
})
export class AboutPageComponent {
  protected readonly skills = ['Figma', 'Angular', 'VS Code', 'Github'];

  protected readonly builtProjects: ProjectCard[] = [
    {
      title: 'Chirp Vault',
      description: 'Hockey trading card collection app.',
      tags: ['Angular', 'SCSS'],
      link: 'https://chirp-vault.com/',
      icon: LucidePlayingCardsFan
    },
    {
      title: 'NG Conf Documentary',
      description: 'A community documentary about the largest Angular conference.',
      tags: ['Videography', 'Angular'],
      link: 'https://www.youtube.com/watch?v=RB4GQqU_54c',
      icon: LucideTvMinimalPlay
    },
    {
      title: 'Friends of Figma Twin Cities',
      description: 'I helped co-found and now lead a local Figma community group in the Twin Cities.',
      tags: ['Community', 'Figma'],
      link: 'https://friends.figma.com/twin-cities/',
      icon: LucideHeartHandshake
    },
  ];

  protected readonly funItems = [
    {
      kicker: 'Go Wild',
      title: 'Hockey Nights',
      description:
        'I rarely miss a Minnesota Wild game. I love the speed, strategy, and momentum swings that make hockey such a fun reset from the work week.',
      photos: [
        {
          src: '/assets/images/wild-spirit.jpg',
          alt: 'At a Wild hockey game holding a puck',
          caption: 'Playoffs games are the best'
        },
        {
          src: '/assets/images/wild01.jpg',
          alt: 'Grand Casino Arena hockey',
          caption: 'The beauty of fresh ice'
        },
        {
          src: '/assets/images/skating.jpg',
          alt: 'Standing on the Grand Casino Arena ice',
          caption: 'Attempting to learn to play hockey'
        },
      ]
    },
    {
      kicker: 'Always Exploring',
      title: 'Travel Adventures',
      description:
        'Travel keeps me curious, and it\'s something I\'ve been doing since I can remember. I enjoy exploring new cities, architecture, and local foods.',
      photos: [
        {
          src: '/assets/images/japan.jpg',
          alt: 'Travel moment in Japan',
          caption: 'Tokyo temple'
        },
        {
          src: '/assets/images/china.JPG',
          alt: 'Street and architecture details in China',
          caption: 'Zhujiajiao ancient watertown'
        },
        {
          src: '/assets/images/costarica.jpg',
          alt: 'Portrait during a travel day in Costa Rica',
          caption: 'Costa Rica Tamarindo sunset'
        }
      ]
    },
    {
      kicker: 'Random',
      title: 'A Little Bit of Everything',
      description:
        'Variety is the spice of life, and I enjoy trying new things and exploring different interests.',
      photos: [
        {
          src: '/assets/images/boardgames.jpg',
          alt: 'Playing board games with friends',
          caption: 'Always playing new board games with friends - MTG'
        },
        {
          src: '/assets/images/myart.jpg',
          alt: 'Watercolor blob painting',
          caption: 'Playing with watercolor - inspired by another artist'
        },
        {
          src: '/assets/images/cookingclub.JPG',
          alt: 'Squash and shrimp dish',
          caption: 'A dish from COVID digital cooking club'
        }
      ]
    }
  ];
}
