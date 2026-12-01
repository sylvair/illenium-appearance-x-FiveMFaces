import { useState, useRef, useEffect, ReactElement, useCallback, ReactNode } from 'react';
import styled, { css } from 'styled-components';
import {
  FaVideo,
  FaStreetView,
  FaUndo,
  FaRedo,
  FaSmile,
  FaMale,
  FaShoePrints,
  FaSave,
  FaTimes,
  FaTshirt,
  FaHatCowboy,
  FaSocks,
} from 'react-icons/fa';
import { GiClothes } from 'react-icons/gi';
import faceIconSvg from './ff.icon.svg?raw';
import importIconSvg from './ff_import.svg?raw';
import exportIconSvg from './ff_export.svg?raw';

const faceIcon = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(faceIconSvg)}`;
const importIcon = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(importIconSvg)}`;
const exportIcon = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(exportIconSvg)}`;

import { CameraState, ClothesState, RotateState } from './interfaces';
import { useNuiState } from '../../hooks/nuiState';
import { getFaceTransferTexts } from './faceTransferLocales';

interface ToggleButtonProps {
  active: boolean;
}

interface ToggleOptionProps {
  active: boolean;
  onClick: () => void;
  children?: ReactNode;
}

interface ExtendendContainerProps {
  width: number;
}

interface ExtendendOptionProps {
  icon: ReactElement;
  children?: ReactNode;
  accent?: boolean;
}

interface OptionsProps {
  camera: CameraState;
  rotate: RotateState;
  clothes: ClothesState;
  handleSetClothes: (key: keyof ClothesState) => void;
  handleSetCamera: (key: keyof CameraState) => void;
  handleTurnAround: () => void;
  handleRotateLeft: () => void;
  handleRotateRight: () => void;
  handleSave: () => void;
  handleExit: () => void;
  enableExit: boolean;
  handleFaceImport: () => void;
  handleFaceExport: () => void;
  enableFaceTransfer: boolean;
}

const Container = styled.div`
  height: 100vh;

  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;

  padding: 40px 0;

  > * {
    & + * {
      margin-top: 10px;
    }
  }
`;

const ToggleButton = styled.button<ToggleButtonProps>`
  height: 40px;
  width: 40px;

  display: flex;
  align-items: center;
  justify-content: center;

  border: 0;
  border-radius: 50%;

  box-shadow: 0px 0px 5px rgb(0, 0, 0, 0.2);

  transition: all 0.2s;

  color: rgba(${props => props.theme.fontColor || '255, 255, 255'}, 0.9);
  background: rgba(${props => props.theme.secondaryBackground || '0, 0, 0'}, 0.7);

  &:hover {
    color: rgba(${props => props.theme.fontColor || '255, 255, 255'}, 1);
    background: rgba(${props => props.theme.primaryBackground || '0, 0, 0'}, 0.9);
    ${props => props.theme.smoothBackgroundTransition ? 'transition: background 0.2s;' : ''}
    ${props => props.theme.scaleOnHover ? 'transform: scale(1.05);' : ''}
  }

  &:active {
    transform: scale(0.8);
  }

  ${({ active }) =>
    active &&
    css`
      color: rgba(${props => props.theme.fontColorSelected || '0, 0, 0'}, 0.7);
      background: rgba(${props => props.theme.primaryBackgroundSelected || '255, 255, 255'}, 1);

      &:hover {
        color: rgba(${props => props.theme.fontColorSelected || '0, 0, 0'}, 0.9);
        background: rgba(${props => props.theme.primaryBackgroundSelected || '255, 255, 255'}, 1);
        ${props => props.theme.smoothBackgroundTransition ? 'transition: background 0.2s;' : ''}
      }
    `}
`;

const Option = styled.button`
  height: 40px;
  width: 40px;

  position: relative;

  display: flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  border: 0;
  border-radius: 50%;

  box-shadow: 0px 0px 5px rgb(0, 0, 0, 0.2);

  transition: all 0.1s;

  color: rgba(${props => props.theme.fontColor || '255, 255, 255'}, 0.9);
  background: rgba(${props => props.theme.secondaryBackground || '0, 0, 0'}, 0.7);

  &:hover {
    color: rgba(${props => props.theme.fontColorHover || '255, 255, 255'}, 1);
    background: rgba(${props => props.theme.primaryBackground || '0, 0, 0'}, 0.9);
    ${props => props.theme.smoothBackgroundTransition ? 'transition: background 0.2s;' : ''}
    ${props => props.theme.scaleOnHover ? 'transform: scale(1.05);' : ''}
  }

  &:active {
    transform: scale(0.8);
    color: rgba(${props => props.theme.secondaryBackground || '0, 0, 0'}, 0.7);
    background: rgba(${props => props.theme.primaryBackgroundSelected || '255, 255, 255'}, 1);
  }
`;

const ExtendedContainer = styled.div<ExtendendContainerProps>`
  height: 40px;

  display: flex;
  align-items: flex-start;
  justify-content: flex-start;

  width: ${({ width }) => `${width + 40}px`};

  transition: width 0.3s;

  overflow: hidden;
`;

const ExtendedIcon = styled.div<{ accent?: boolean }>`
  height: 40px;
  width: 40px;

  display: flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  box-sizing: border-box;
  border: ${({ accent }) => accent ? '1px solid #bdf611' : '0'};
  border-radius: 50%;

  color: rgba(${props => props.theme.fontColor || '255, 255, 255'}, 0.9);
  background: rgba(${props => props.theme.secondaryBackground || '0, 0, 0'}, 0.7);
`;

const FaceIcon = styled.img`
  width: 22px; height: 22px;
`;

const FaceActionIcon = styled.img`
  width: 22px; height: 22px;
`;

const FaceAction = styled(Option)`
  box-sizing: border-box;
  border: 1px solid #bdf611;
  &:hover {
    color: rgba(${props => props.theme.fontColor || '255, 255, 255'}, 0.9);
    background: rgba(${props => props.theme.secondaryBackground || '0, 0, 0'}, 0.7);
    box-shadow: 0px 0px 5px rgb(0, 0, 0, 0.2);
    ${props => props.theme.scaleOnHover ? 'transform: scale(1.05);' : ''}
  }
  &:active {
    color: rgba(${props => props.theme.fontColor || '255, 255, 255'}, 0.9);
    background: rgba(${props => props.theme.secondaryBackground || '0, 0, 0'}, 0.7);
    transform: scale(0.8);
  }
`;

const ExtendedChildren = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;

  padding-left: 10px;

  > * {
    & + * {
      margin-left: 10px;
    }
  }
`;

const ToggleOption: React.FC<ToggleOptionProps> = ({ children, active, onClick }) => {
  return (
    <ToggleButton type="button" active={active} onClick={onClick}>
      {children}
    </ToggleButton>
  );
};

const ExtendedOption: React.FC<ExtendendOptionProps> = ({ children, icon, accent }) => {
  const [extended, setExtended] = useState(true);

  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) {
      setWidth(ref.current.offsetWidth);
      setExtended(false);
    }
  }, [ref, setWidth]);

  const handleMouseEnter = useCallback(() => {
    setExtended(true);
  }, [setExtended]);

  const handleMouseLeave = useCallback(() => {
    setExtended(false);
  }, [setExtended]);

  return (
    <ExtendedContainer width={extended ? width : 0} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <ExtendedIcon accent={accent}>{icon}</ExtendedIcon>
      <ExtendedChildren ref={ref}>{children}</ExtendedChildren>
    </ExtendedContainer>
  );
};

const Options: React.FC<OptionsProps> = ({
  camera,
  rotate,
  clothes,
  handleSetClothes,
  handleSetCamera,
  handleTurnAround,
  handleRotateLeft,
  handleRotateRight,
  handleExit,
  handleSave,
  enableExit,
  handleFaceImport,
  handleFaceExport,
  enableFaceTransfer,
}) => {
  const { locales } = useNuiState();
  const texts = getFaceTransferTexts(locales?.faceTransferLocale);
  const faceOption = enableFaceTransfer && <ExtendedOption accent icon={<FaceIcon src={faceIcon} alt="Yüz aktarımı" />}>
    <FaceAction type="button" title={texts.import} aria-label={texts.import} onClick={handleFaceImport}><FaceActionIcon src={importIcon} alt="" /></FaceAction>
    <FaceAction type="button" title={texts.export} aria-label={texts.export} onClick={handleFaceExport}><FaceActionIcon src={exportIcon} alt="" /></FaceAction>
  </ExtendedOption>;

  return (
    <Container>
      <ExtendedOption icon={<FaVideo size={20} />}>
        <ToggleOption active={camera.head} onClick={() => handleSetCamera('head')}>
          <FaSmile size={20} />
        </ToggleOption>
        <ToggleOption active={camera.body} onClick={() => handleSetCamera('body')}>
          <FaMale size={20} />
        </ToggleOption>
        <ToggleOption active={camera.bottom} onClick={() => handleSetCamera('bottom')}>
          <FaShoePrints size={20} />
        </ToggleOption>
      </ExtendedOption>
      <ExtendedOption icon={<GiClothes size={20} />}>
        <ToggleOption active={clothes.head} onClick={() => handleSetClothes('head')}>
          <FaHatCowboy size={20} />
        </ToggleOption>
        <ToggleOption active={clothes.body} onClick={() => handleSetClothes('body')}>
          <FaTshirt size={20} />
        </ToggleOption>
        <ToggleOption active={clothes.bottom} onClick={() => handleSetClothes('bottom')}>
          <FaSocks size={20} />
        </ToggleOption>
      </ExtendedOption>
      <Option onClick={handleTurnAround}>
        <FaStreetView size={20} />
      </Option>
      <ToggleOption active={rotate.left} onClick={handleRotateLeft}>
        <FaRedo size={20} />
      </ToggleOption>
      <ToggleOption active={rotate.right} onClick={handleRotateRight}>
        <FaUndo size={20} />
      </ToggleOption>
      {!enableExit && faceOption}
      <Option onClick={handleSave}>
        <FaSave size={20} />
      </Option>
      {enableExit && faceOption}
      {enableExit &&
      <Option onClick={handleExit}>
        <FaTimes size={20} />
      </Option>}

    </Container>
  );
};

export default Options;
