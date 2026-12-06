import { P } from 'components';
import { Category } from 'modules/cards/_components/setControls/types';

export const categories: Array<Category> = [
  {
    icon: 'cash',
    title: 'Cash',
    descriptionDisabled: (
      <P>Disabling this category will stop card from working at other financial institutions</P>
    ),
    descriptionEnabled: (
      <P>Enabling this category will stop card from working at other financial institutions</P>
    ),
    xpenceCCName: 'Cash',
    editable: true,
  },
  {
    icon: 'entertainment',
    title: 'Entertainment',
    descriptionDisabled: (
      <P>
        Disabling this category will stop card from working at cinemas, theatres, golf courses, etc
      </P>
    ),
    descriptionEnabled: (
      <P>
        Enabling this category will stop card from working at cinemas, theatres, golf courses, etc
      </P>
    ),
    xpenceCCName: 'Entertainment',
    editable: true,
  },
  {
    icon: 'equipment-and-materials',
    title: 'Equipment & Materials',
    descriptionDisabled: (
      <P>
        Disabling this category will stop this card from working at hardware stores, furniture
        stores, etc
      </P>
    ),
    descriptionEnabled: (
      <P>
        Enabling this category will stop this card from working at hardware stores, furniture
        stores, etc
      </P>
    ),
    xpenceCCName: 'EquipmentAndMaterials',
    editable: true,
  },
  {
    icon: 'marketing',
    title: 'Marketing',
    descriptionDisabled: (
      <P>
        Disabling this category will stop this card from working at Facebook, Linkedin, Google,
        AdWords, etc
      </P>
    ),
    descriptionEnabled: (
      <P>
        Enabling this category will stop this card from working at Facebook, Linkedin, Google,
        AdWords, etc
      </P>
    ),
    xpenceCCName: 'Marketing',
    editable: true,
  },
  {
    icon: 'meals',
    title: 'Meals',
    descriptionDisabled: (
      <P>
        Disabling this category will stop this card from working at restaurants, cafes, bars,
        groceries, etc
      </P>
    ),
    descriptionEnabled: (
      <P>
        Enabling this category will stop this card from working at restaurants, cafes, bars,
        groceries, etc
      </P>
    ),
    xpenceCCName: 'Meals',
    editable: true,
  },
  {
    icon: 'office',
    title: 'Office',
    descriptionDisabled: (
      <P>
        Disabling this category will stop this card from working at office supplies, stationary
        stores, etc
      </P>
    ),
    descriptionEnabled: (
      <P>
        Enabling this category will stop this card from working at office supplies, stationary
        stores, etc
      </P>
    ),
    xpenceCCName: 'Office',
    editable: true,
  },
  {
    icon: 'travel',
    title: 'Travel',
    descriptionDisabled: (
      <P>
        Disabling this category will stop this card from working at airplanes, hotels, train
        stations, etc
      </P>
    ),
    descriptionEnabled: (
      <P>
        Enabling this category will stop this card from working at airplanes, hotels, train
        stations, etc
      </P>
    ),
    xpenceCCName: 'Travel',
    editable: true,
  },
  {
    icon: 'phone',
    title: 'Phone',
    descriptionDisabled: (
      <P>Disabling this category will stop this card from working at telecoms providers, etc</P>
    ),
    descriptionEnabled: (
      <P>Enabling this category will stop this card from working at telecoms providers, etc</P>
    ),
    xpenceCCName: 'Phone',
    editable: true,
  },
  {
    icon: 'cloud-service',
    title: 'Software',
    descriptionDisabled: (
      <P>
        Disabling this category will stop this card from working at Microsoft, Figma, Adobe,
        Atlassians, etc
      </P>
    ),
    descriptionEnabled: (
      <P>
        Enabling this category will stop this card from working at Microsoft, Figma, Adobe,
        Atlassians, etc
      </P>
    ),
    xpenceCCName: 'Software',
    editable: true,
  },
  {
    icon: 'service',
    title: 'Services',
    descriptionDisabled: (
      <P>
        Disabling this category will stop this card from working at accounts, schools, hospitals,
        etc
      </P>
    ),
    descriptionEnabled: (
      <P>
        Enabling this category will stop this card from working at accounts, schools, hospitals, etc
      </P>
    ),
    xpenceCCName: 'Services',
    editable: true,
  },
  {
    icon: 'car',
    title: 'Transportation',
    descriptionDisabled: (
      <P>Disabling this category will stop this card from working at Uber, Careem, taxis, etc</P>
    ),
    descriptionEnabled: (
      <P>Enabling this category will stop this card from working at Uber, Careem, taxis, etc</P>
    ),
    xpenceCCName: 'Transportation',
    editable: true,
  },
  {
    icon: 'other',
    title: 'Other',
    descriptionDisabled: (
      <P>Disabling this category will stop this card from working at unclassfied merchants, etc</P>
    ),
    descriptionEnabled: (
      <P>Enabling this category will stop this card from working at unclassfied merchants, etc</P>
    ),
    xpenceCCName: 'Unknown',
    editable: true,
  },
  {
    icon: 'topup',
    title: 'Top-up',
    descriptionDisabled: <span />,
    descriptionEnabled: <span />,
    xpenceCCName: 'Top-up',
    editable: false,
  },
];
