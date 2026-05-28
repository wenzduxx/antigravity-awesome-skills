import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, fireEvent, render } from '@testing-library/react';
import SkillStarButton from '../SkillStarButton';

vi.mock('../../hooks/useSkillStars', () => ({ useSkillStars: vi.fn() }));
import { useSkillStars } from '../../hooks/useSkillStars';

describe('SkillStarButton', () => {
  const mockHandleSaveClick = vi.fn().mockResolvedValue(undefined);
  const setupMock = (hasSaved = false, isSaving = false) => {
    vi.mocked(useSkillStars).mockReturnValue({ hasSaved, isSaving, handleSaveClick: mockHandleSaveClick });
  };

  beforeEach(() => vi.clearAllMocks());

  it('renders default state & handles click', async () => {
    const mockOnSaveClick = vi.fn();
    setupMock();
    render(<SkillStarButton skillId="test-skill" onSaveClick={mockOnSaveClick} />);

    const btn = screen.getByRole('button', { name: /save locally/i });
    expect(btn).toBeInTheDocument();
    expect(btn).not.toBeDisabled();
    expect(screen.queryByText(/community saves/i)).not.toBeInTheDocument();

    fireEvent.click(btn);
    expect(mockHandleSaveClick).toHaveBeenCalledTimes(1);
    await Promise.resolve();
    expect(mockOnSaveClick).toHaveBeenCalledTimes(1);
  });

  it('renders saved state', () => {
    setupMock(true);
    render(<SkillStarButton skillId="test-skill" />);
    const btn = screen.getByRole('button', { name: /saved locally/i });
    expect(btn).toBeDisabled();
  });

  it('displays community count > 0', () => {
    setupMock();
    render(<SkillStarButton skillId="test-skill" communityCount={42} />);
    expect(screen.getByText('42 community saves')).toBeInTheDocument();
  });

  it('prevents actions when saving or already saved', () => {
    const mockOnSaveClick = vi.fn();

    // Already saved
    setupMock(true, false);
    const { unmount } = render(<SkillStarButton skillId="test-skill" onSaveClick={mockOnSaveClick} />);
    fireEvent.click(screen.getByRole('button'));
    expect(mockHandleSaveClick).not.toHaveBeenCalled();
    unmount();

    // Saving
    setupMock(false, true);
    render(<SkillStarButton skillId="test-skill" onSaveClick={mockOnSaveClick} />);
    fireEvent.click(screen.getByRole('button'));
    expect(mockHandleSaveClick).not.toHaveBeenCalled();
  });

  it('renders compact state & handles click', async () => {
    const mockOnSaveClick = vi.fn();
    setupMock();
    render(<SkillStarButton skillId="test-skill" variant="compact" onSaveClick={mockOnSaveClick} />);

    const btn = screen.getByRole('button', { name: /save locally/i });
    expect(btn.parentElement).toHaveClass('flex flex-wrap items-center gap-2');

    fireEvent.click(btn);
    expect(mockHandleSaveClick).toHaveBeenCalledTimes(1);
    await Promise.resolve();
    expect(mockOnSaveClick).toHaveBeenCalledTimes(1);
  });

  it('displays community count in compact variant', () => {
    setupMock();
    render(<SkillStarButton skillId="test-skill" communityCount={1000} variant="compact" />);
    expect(screen.getByText('1,000 community saves')).toBeInTheDocument();
  });
});
