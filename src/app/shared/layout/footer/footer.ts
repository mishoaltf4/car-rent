import { Component } from '@angular/core';

interface IFooterColumn {
  title: string;
  links: string[];
}

/** Figma "Footer": brand + vision, three link columns, divider and copyright row. */
@Component({
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly columns: IFooterColumn[] = [
    { title: 'About', links: ['How it works', 'Featured', 'Partnership', 'Bussiness Relation'] },
    { title: 'Community', links: ['Events', 'Blog', 'Podcast', 'Invite a friend'] },
    { title: 'Socials', links: ['Discord', 'Instagram', 'Twitter', 'Facebook'] },
  ];
}
