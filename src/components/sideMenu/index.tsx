/* eslint-disable react/jsx-no-comment-textnodes */
import classNames from 'classnames';
import AvatarContainer from 'components/AvatarContainer/AvatarContainer';
import { Icon, IconProps } from 'components/icon';
import { P } from 'components/typography';
import { User } from 'components/user';
import { SidebarContext } from 'helpers/SidebarProvider';
import { useAppDispatch } from 'hooks';
import { toggleLogoutDrawer } from 'modules/auth/_store/authSlice';
import React, { useContext, useEffect } from 'react';
import SVG from 'react-inlinesvg';
import {
  Menu,
  MenuItem,
  ProSidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SubMenu,
} from 'react-pro-sidebar';
import { Link, useLocation } from 'react-router-dom';

import './react-pro-sidebar-style.css';

export interface MenuList {
  label: string;
  icon?: IconProps['name'];
  route: string;
  isExternal?: boolean;
  isActive: boolean;
  isHighlightable: boolean;
  hasPermission?: boolean;
  children?: MenuList[];
}

interface SideMenuProps {
  menu: MenuList[];
  logo: string;
  name: string;
  username: string;
  team: string;
  avatar?: string;
  avatarId?: string;
}

const renderSidebarMenu = (menuList: MenuList[], level = -1) => {
  const currentLevel = level + 1;
  const cls = (ml: MenuList) => ({
    'bg-primary-purple': ml.isActive && currentLevel < 1,
    'bg-transparent': !ml.isActive,
  });

  return menuList.map(ml => {
    if (ml.children) {
      return (
        <div
          className={classNames('flex w-full justify-start hover:bg-soft-white', {
            nested: currentLevel >= 1,
          })}
          key={ml.label}>
          <div className={classNames('mt-2 h-6 w-[2.8px] rounded-full ', cls(ml))} />
          <SubMenu
            className="w-full"
            key={ml.label}
            title={ml.label}
            icon={ml.icon && <Icon className="[&_path]:stroke-transparent" name={ml.icon} />}>
            {renderSidebarMenu(ml.children || [], currentLevel)}
          </SubMenu>
        </div>
      );
    } else
      return (
        <div
          className={classNames('flex w-full items-center justify-start hover:bg-soft-white', {
            nested: currentLevel >= 1,
          })}
          key={ml.label}>
          <div className={classNames('h-6 w-[2.8px] rounded-full', cls(ml))} />
          <MenuItem
            className="w-full"
            key={ml.label}
            icon={ml.icon && <Icon includeStroke className="[&_path]:stroke-4" name={ml.icon} />}
            active={ml.isActive}>
            <P semibold>{ml.label}</P>
            {ml.isExternal ? (
              <a href={ml.route} key={ml.label} target="_blank" rel="noopener noreferrer"></a>
            ) : (
              <Link className="ml-0" to={ml.route} key={ml.label} />
            )}
          </MenuItem>
        </div>
      );
  });
};

export const SideMenu: React.FC<SideMenuProps> = ({
  menu,
  logo,
  name,
  avatarId,
  username,
  avatar,
  team,
}) => {
  const dispatch = useAppDispatch();
  const { isOpen, toggleSideBar } = useContext(SidebarContext);
  const location = useLocation();

  useEffect(() => {
    isOpen && toggleSideBar();
  }, [location]);

  return (
    <ProSidebar toggled={isOpen} onToggle={toggleSideBar} breakPoint="lg">
      <SidebarHeader className="relative bg-soft-white px-8 py-7 dark:bg-secondary-space-blue dark:text-soft-white">
        <Icon
          name="cross"
          className="absolute right-5 top-5 inline cursor-pointer hover:drop-shadow-lg active:drop-shadow-sm lg:hidden"
          onClick={toggleSideBar}
        />

        <AvatarContainer id={avatarId || ''} imgURL={logo} name={name} />
        <P className="text-gray-dark">{name}</P>
      </SidebarHeader>

      <SidebarContent className="flex h-full flex-col justify-center border-t-0 bg-white py-4 dark:bg-secondary-space-blue dark:text-soft-white">
        <Menu>
          {renderSidebarMenu(menu)}
          <MenuItem
            className="mx-1 mt-7 flex w-full items-center justify-start lg:hidden"
            icon={<Icon includeStroke name="logout" />}
            onClick={() => dispatch(toggleLogoutDrawer())}>
            <P semibold>Log out</P>
          </MenuItem>
        </Menu>

        <Menu className="mt-auto mb-0 lg:my-auto">
          <MenuItem>
            <User name={username} team={team} src={avatar} avatarSize="small" small />
          </MenuItem>
          <MenuItem
            className="mx-1 hidden lg:flex"
            icon={<Icon includeStroke name="logout" />}
            onClick={() => dispatch(toggleLogoutDrawer())}>
            <P semibold>Log out</P>
          </MenuItem>
        </Menu>
      </SidebarContent>

      <SidebarFooter className="flex items-center gap-1 px-[20px]  pb-10 dark:bg-secondary-space-blue dark:text-soft-white lg:py-16">
        <SVG
          src={`/assets/icons/xpence_logo_main.svg`}
          style={{ width: '100px', height: '27px' }}
          loader={<div style={{ width: '100px', height: '27px' }} />}
        />
        <span className="mt-1.5 text-xs italic text-primary-aqua-green">beta</span>
      </SidebarFooter>
    </ProSidebar>
  );
};
