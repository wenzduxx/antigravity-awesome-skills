import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { SkillStarButton } from '../SkillStarButton';
import { useSkillStars } from '../../hooks/useSkillStars';

vi.mock('../../hooks/useSkillStars');

describe('SkillStarButton', () => {
  const mockUseSkillStars = (overrides = {}) => {
    vi.mocked(useSkillStars).mockReturnValue({
      hasSaved: false, isSaving: false, handleSaveClick: vi.fn(), starsCount: 0, setStarsCount: vi.fn(), ...overrides
    });
  };

  it('renders default button correctly when not saved', () => {
    mockUseSkillStars();
    render(<SkillStarButton skillId="test" communityCount={10} />);
    expect(screen.getByText('Save locally')).toBeInTheDocument();
    expect(screen.getByText('10 community saves')).toBeInTheDocument();
  });

  it('renders correctly when saved', () => {
    mockUseSkillStars({ hasSaved: true });
    render(<SkillStarButton skillId="test" />);
    expect(screen.getByText('Saved locally')).toBeInTheDocument();
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('renders compact variant correctly', () => {
    mockUseSkillStars();
    render(<SkillStarButton skillId="test" communityCount={10} variant="compact" />);
    expect(screen.getByText('Save locally')).toBeInTheDocument();
  });

  it('handles click correctly', async () => {
    const handleSaveClickMock = vi.fn().mockResolvedValue(undefined);
    mockUseSkillStars({ handleSaveClick: handleSaveClickMock });
    const onSaveClickMock = vi.fn();

    render(<SkillStarButton skillId="test" onSaveClick={onSaveClickMock} />);
    fireEvent.click(screen.getByRole('button'));

    expect(handleSaveClickMock).toHaveBeenCalled();
    await Promise.resolve();
    expect(onSaveClickMock).toHaveBeenCalled();
  });

  it('does not trigger handleSaveClick when already saved', () => {
    const handleSaveClickMock = vi.fn();
    const onSaveClickMock = vi.fn();

    mockUseSkillStars({ hasSaved: true, handleSaveClick: handleSaveClickMock });
    render(<SkillStarButton skillId="test" onSaveClick={onSaveClickMock} />);
    fireEvent.click(screen.getByRole('button'));

    expect(handleSaveClickMock).not.toHaveBeenCalled();
    expect(onSaveClickMock).not.toHaveBeenCalled();
  });

  it('does not trigger handleSaveClick when saving', () => {
    const handleSaveClickMock = vi.fn();
    const onSaveClickMock = vi.fn();

    mockUseSkillStars({ isSaving: true, handleSaveClick: handleSaveClickMock });
    render(<SkillStarButton skillId="test" onSaveClick={onSaveClickMock} />);
    fireEvent.click(screen.getByRole('button'));

    expect(handleSaveClickMock).not.toHaveBeenCalled();
    expect(onSaveClickMock).not.toHaveBeenCalled();
  });

  it('handles zero community saves', () => {
    mockUseSkillStars();
    render(<SkillStarButton skillId="test" communityCount={0} />);
    expect(screen.queryByText(/community saves/)).not.toBeInTheDocument();
  });
});
