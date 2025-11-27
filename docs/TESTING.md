# Testing Guide

## Running Tests

\\\ash
npm test
\\\

## Test Coverage

- SVG Generator: Unit tests for all pattern variants
- Authentication: Session management and security
- Minting: Single and batch minting operations

## Writing Tests

Use Jest for unit tests:

\\\	ypescript
import { describe, it, expect } from '@jest/globals'

describe('Feature', () => {
  it('should work correctly', () => {
    expect(true).toBe(true)
  })
})
\\\
