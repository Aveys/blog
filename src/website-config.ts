export interface WebsiteConfig {
  title: string;
  description: string;
  coverImage: string;
  /**
   * Specifying a valid BCP 47 language helps screen readers announce text properly.
   * See: https://dequeuniversity.com/rules/axe/2.2/valid-lang
   */
  lang: string;
  /**
   * blog full path, no ending slash!
   */
  siteUrl: string;
  facebook?: string;
  twitter?: string;
  /**
   * hide or show all email subscribe boxes
   */
  showSubscribe: boolean;
  /**
   * create a list on mailchimp and then create an embeddable signup form. this is the form action
   */
  mailchimpAction?: string;
  /**
   * this is the hidden input field name
   */
  mailchimpName?: string;
  /**
   * Gmaps Api Key
   */
  mapsKey: string;
}

const config: WebsiteConfig = {
  title: 'Foxtrotteur',
  description: 'Un renard français en Amérique du nord',
  coverImage: 'img/blog-cover.jpg',
  lang: 'fr',
  siteUrl: 'https://foxtrotteur.fr',
  facebook: 'https://fb.me/Foxtrotteur',
  twitter: 'https://twitter.com/fofoxfra',
  mapsKey: 'AIzaSyBXLuGzsAGeYLURQJMIDE8zKs14DNPilQs',
  showSubscribe: false
};

export default config;
